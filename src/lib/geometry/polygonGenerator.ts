import * as THREE from 'three';
import {
  CalculatedMetrics,
  FurnitureConfig,
  MaterialSpec,
  StructureStyle,
} from '@/src/types/furniture';
import {
  buildThickPolygonalPlate,
  computePolygonArea,
  mergeFlatGeometries,
} from './geometryUtils';

export interface GeneratedFrontPanel {
  index: number;
  geometry: THREE.BufferGeometry;
  centroid: THREE.Vector3;
  normal: THREE.Vector3;
  widthCm: number;
  heightCm: number;
  areaM2: number;
  depthOffsetCm: number;
  isAccent: boolean;
  material: MaterialSpec;
}

export interface GeneratedCountertop {
  geometry: THREE.BufferGeometry;
  widthM: number;
  depthM: number;
  thicknessM: number;
  topY: number;
  frontZ: number;
}

export interface GeneratedSidePanel {
  geometry: THREE.BufferGeometry;
  center: THREE.Vector3;
  side: 'left' | 'right';
}

export function resolveStructureStyle(config: FurnitureConfig): StructureStyle {
  if (config.geometry.structureStyle) return config.geometry.structureStyle;
  if (config.category === 'polygonal-table') return 'table-pedestal';
  if (config.category === 'office-desk') return 'desk-open';
  return 'counter';
}

/**
 * Determines if front panel `i` uses the accent material based on accentPattern.
 */
export function isPanelAccent(index: number, config: FurnitureConfig): boolean {
  const { accentPattern, accentIndex } = config.materials;
  const count = config.geometry.frontPanelCount;
  const safeAnchor = ((accentIndex % count) + count) % count;

  if (accentPattern === 'none') return false;
  if (accentPattern === 'single-hero') return index === safeAnchor;
  if (accentPattern === 'alternating') return index % 2 === 1;
  if (accentPattern === 'asymmetric-cluster') {
    return index === safeAnchor || index === (safeAnchor + 1) % count;
  }
  return false;
}

/**
 * Resolves the effective MaterialSpec for a specific front panel.
 */
export function resolvePanelMaterial(index: number, config: FurnitureConfig): MaterialSpec {
  const override = config.materials.panelOverrides[index];
  if (override?.material) return override.material;
  return isPanelAccent(index, config)
    ? config.materials.accentFacade
    : config.materials.primaryFacade;
}

/**
 * Deterministic architectural rhythm wave for vertex offsets.
 */
function rhythmNoise(idx: number, seedOffset: number): number {
  const x = Math.sin(idx * 2.173 + seedOffset * 1.31) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Generates the procedural polygonal front panels (in meters, bottom-center grounded at y = 0).
 */
export function generateFrontPanels(config: FurnitureConfig): GeneratedFrontPanel[] {
  const { dimensions, geometry, finishing, materials } = config;
  const W_full = dimensions.width / 100;
  const H = dimensions.height / 100;
  const D = dimensions.depth / 100;
  const baseH = dimensions.baseHeight / 100;
  const topT = dimensions.countertopThickness / 100;
  const overhang = dimensions.countertopOverhang / 100;

  const structureStyle = resolveStructureStyle(config);
  const facadePattern = geometry.facadePattern ?? 'zigzag';
  const tableBaseStyle = geometry.tableBaseStyle ?? 'twin-prism';

  // Determine vertical span & horizontal inset based on furniture archetype
  let yBot = baseH;
  const yTop = H - topT;
  let W = W_full;
  let zBasePlane = D / 2 - Math.min(overhang * 0.55, D * 0.16);

  if (structureStyle === 'desk-open') {
    // Open-legroom desk: polygonal folded apron sits under the tabletop
    const apronH = Math.min(0.22, Math.max(0.12, (yTop - baseH) * 0.28));
    yBot = Math.max(0.42, yTop - apronH);
    W = W_full * 0.94;
  } else if (structureStyle === 'table-pedestal') {
    if (tableBaseStyle === 'central-prism') {
      // Prism Coffee Table: sculpted faceted core wraps under cantilevered top
      yBot = 0.025;
      W = W_full * 0.72;
      zBasePlane = D * 0.34;
    } else if (tableBaseStyle === 'hexa-column') {
      // Hexa Side Table: compact faceted collar below hexagon top
      yBot = Math.max(0.08, yTop - 0.11);
      W = W_full * 0.56;
      zBasePlane = D * 0.24;
    } else {
      // Conference / Dining / Console: crisp chamfered folded apron band
      const apronH = Math.min(0.11, Math.max(0.07, H * 0.12));
      yBot = yTop - apronH;
      W = W_full * 0.84;
      zBasePlane = D * 0.38;
    }
  }

  const facadeH = Math.max(0.07, yTop - yBot);
  const rakeRad = THREE.MathUtils.degToRad(geometry.frontRakeDeg);
  const zTopPlane = zBasePlane + Math.tan(rakeRad) * facadeH * 0.35;

  const N = Math.max(2, Math.min(14, Math.round(geometry.frontPanelCount)));
  const bSteps = Math.ceil(N / 2);
  const tSteps = Math.floor(N / 2);

  const asym = geometry.asymmetry / 100;
  const depthScale = structureStyle === 'counter' ? 1 : 0.45;
  const depthM = (geometry.panelDepthCm / 100) * depthScale;
  const angleFactor = THREE.MathUtils.clamp(geometry.panelAngleDeg / 35, 0, 1);
  const plateThick = structureStyle === 'counter' ? 0.022 : 0.016;
  const bevelM = geometry.cornerBevelMm / 1000;
  const gapM = finishing.panelGapMm / 1000;

  // Compute bottom vertex X/Z positions
  const bottomPts: THREE.Vector3[] = [];
  for (let i = 0; i <= bSteps; i++) {
    const t = i / bSteps;
    const jitter =
      i === 0 || i === bSteps
        ? 0
        : (rhythmNoise(i, 1) - 0.5) * (W / bSteps) * 0.48 * asym;
    const x = -W / 2 + t * W + jitter;

    let zWave = 0;
    if (facadePattern === 'wave') {
      zWave =
        (0.5 + 0.5 * Math.sin(t * Math.PI * 2.5 + 0.4)) *
        depthM *
        (0.55 + 0.45 * angleFactor);
    } else if (facadePattern === 'modular') {
      const bay = Math.floor(t * 3);
      zWave = (bay % 2 === 1 ? 0.9 : 0.35) * depthM * (0.5 + 0.5 * angleFactor);
    } else {
      const foldSign = i % 2 === 1 ? 1 : 0.15;
      zWave =
        foldSign * depthM * (0.45 + 0.55 * angleFactor) +
        (rhythmNoise(i, 3) - 0.3) * depthM * 0.35 * asym;
    }

    bottomPts.push(new THREE.Vector3(x, yBot, zBasePlane + Math.max(0, zWave)));
  }

  // Compute top vertex X/Z positions
  const topPts: THREE.Vector3[] = [];
  for (let i = 0; i <= tSteps; i++) {
    const t = i / Math.max(1, tSteps);
    const stagger =
      i === 0 || i === tSteps
        ? 0
        : 0.28 * (rhythmNoise(i, 7) - 0.5) * (W / Math.max(1, tSteps)) * (0.4 + asym);
    const x = -W / 2 + t * W + stagger;

    let zWave = 0;
    if (facadePattern === 'wave') {
      zWave =
        (0.5 + 0.5 * Math.cos(t * Math.PI * 2.5)) *
        depthM *
        (0.45 + 0.55 * angleFactor);
    } else if (facadePattern === 'modular') {
      const bay = Math.floor(t * 3);
      zWave = (bay % 2 === 0 ? 0.85 : 0.25) * depthM * (0.5 + 0.5 * angleFactor);
    } else {
      const foldSign = i % 2 === 0 ? 0.85 : 0.08;
      zWave =
        foldSign * depthM * (0.35 + 0.65 * angleFactor) +
        (rhythmNoise(i, 11) - 0.35) * depthM * 0.4 * asym;
    }

    topPts.push(new THREE.Vector3(x, yTop, zTopPlane + Math.max(0, zWave)));
  }

  // Build N interlocking triangles from bottomPts and topPts
  const rawTriangles: Array<[THREE.Vector3, THREE.Vector3, THREE.Vector3]> = [];
  let bIdx = 0;
  let tIdx = 0;
  let preferTop = true;

  for (let step = 0; step < N; step++) {
    const canAdvanceTop = tIdx < tSteps;
    const canAdvanceBot = bIdx < bSteps;

    if ((preferTop && canAdvanceTop) || !canAdvanceBot) {
      rawTriangles.push([
        bottomPts[bIdx].clone(),
        topPts[tIdx + 1].clone(),
        topPts[tIdx].clone(),
      ]);
      tIdx++;
    } else {
      rawTriangles.push([
        bottomPts[bIdx].clone(),
        bottomPts[bIdx + 1].clone(),
        topPts[tIdx].clone(),
      ]);
      bIdx++;
    }
    preferTop = !preferTop;
  }

  // Construct each selectable panel with optional crystalline double-fold & per-panel override
  const panels: GeneratedFrontPanel[] = [];

  for (let i = 0; i < rawTriangles.length; i++) {
    const [p0, p1, p2] = rawTriangles[i];
    const override = materials.panelOverrides[i];
    const extraDepthM = (override?.depthOffsetCm ?? 0) / 100;
    const extraAngleRad = THREE.MathUtils.degToRad(override?.angleOffsetDeg ?? 0);

    const triCentroid = new THREE.Vector3()
      .add(p0)
      .add(p1)
      .add(p2)
      .divideScalar(3);

    const transformVertex = (v: THREE.Vector3) => {
      const out = v.clone();
      if (Math.abs(extraAngleRad) > 0.001) {
        const dy = out.y - triCentroid.y;
        out.z += dy * Math.sin(extraAngleRad);
      }
      out.z += extraDepthM;
      return out;
    };

    const v0 = transformVertex(p0);
    const v1 = transformVertex(p1);
    const v2 = transformVertex(p2);

    let panelGeo: THREE.BufferGeometry;
    let totalArea = 0;

    if (geometry.foldComplexity >= 2) {
      const apexBiasX = (rhythmNoise(i, 19) - 0.5) * 0.1 * asym;
      const apexBiasY = (rhythmNoise(i, 23) - 0.5) * 0.08 * asym;
      const apexPeakZ = depthM * (0.28 + 0.35 * angleFactor);
      const apex = new THREE.Vector3()
        .add(v0)
        .add(v1)
        .add(v2)
        .divideScalar(3);
      apex.x += apexBiasX;
      apex.y += apexBiasY;
      apex.z += apexPeakZ;

      const sub1 = [v0, v1, apex];
      const sub2 = [v1, v2, apex];
      const sub3 = [v2, v0, apex];

      totalArea =
        computePolygonArea(sub1) +
        computePolygonArea(sub2) +
        computePolygonArea(sub3);

      const g1 = buildThickPolygonalPlate(sub1, plateThick, bevelM, gapM * 0.55);
      const g2 = buildThickPolygonalPlate(sub2, plateThick, bevelM, gapM * 0.55);
      const g3 = buildThickPolygonalPlate(sub3, plateThick, bevelM, gapM * 0.55);
      panelGeo = mergeFlatGeometries([g1, g2, g3]);
    } else {
      const poly = [v0, v1, v2];
      totalArea = computePolygonArea(poly);
      panelGeo = buildThickPolygonalPlate(poly, plateThick, bevelM, gapM);
    }

    const eA = new THREE.Vector3().subVectors(v1, v0);
    const eB = new THREE.Vector3().subVectors(v2, v0);
    const faceNormal = new THREE.Vector3().crossVectors(eA, eB).normalize();

    const xs = [v0.x, v1.x, v2.x];
    const ys = [v0.y, v1.y, v2.y];
    const widthCm = Math.round((Math.max(...xs) - Math.min(...xs)) * 100);
    const heightCm = Math.round((Math.max(...ys) - Math.min(...ys)) * 100);

    panels.push({
      index: i,
      geometry: panelGeo,
      centroid: triCentroid,
      normal: faceNormal,
      widthCm,
      heightCm,
      areaM2: totalArea,
      depthOffsetCm: override?.depthOffsetCm ?? 0,
      isAccent: isPanelAccent(i, config),
      material: resolvePanelMaterial(i, config),
    });
  }

  return panels;
}

/**
 * Generates the architectural countertop slab (with chamfered, straight, polygonal, hexagonal, or octagonal profile).
 */
export function generateCountertop(config: FurnitureConfig): GeneratedCountertop {
  const { dimensions, geometry } = config;
  const W = dimensions.width / 100;
  const H = dimensions.height / 100;
  const D = dimensions.depth / 100;
  const T = dimensions.countertopThickness / 100;
  const overhang = dimensions.countertopOverhang / 100;
  const bevelM = Math.min(geometry.cornerBevelMm / 1000, T * 0.35);

  const halfW = W / 2 + overhang * 0.35;
  const backZ = -D / 2;
  const frontZ = D / 2 + overhang * 0.55;
  const topY = H;
  const botY = H - T;

  if (geometry.countertopProfile === 'hexagonal') {
    const shape = new THREE.Shape();
    const rx = halfW;
    const rz = (frontZ - backZ) * 0.5;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const x = Math.cos(angle) * rx;
      const y = Math.sin(angle) * rz;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, T - bevelM * 2),
      bevelEnabled: bevelM > 0.0005,
      bevelThickness: bevelM,
      bevelSize: bevelM,
      bevelSegments: 2,
    });
    extrudeGeo.rotateX(Math.PI / 2);
    extrudeGeo.translate(0, topY - bevelM, 0);
    extrudeGeo.computeVertexNormals();
    extrudeGeo.computeBoundingBox();

    return {
      geometry: extrudeGeo,
      widthM: halfW * 2,
      depthM: rz * 2,
      thicknessM: T,
      topY,
      frontZ: rz,
    };
  }

  if (geometry.countertopProfile === 'octagonal') {
    const cornerCutX = Math.min(halfW * 0.22, 0.22);
    const cornerCutZ = Math.min((frontZ - backZ) * 0.25, 0.2);
    const shape = new THREE.Shape();
    shape.moveTo(-halfW + cornerCutX, backZ);
    shape.lineTo(halfW - cornerCutX, backZ);
    shape.lineTo(halfW, backZ + cornerCutZ);
    shape.lineTo(halfW, frontZ - cornerCutZ);
    shape.lineTo(halfW - cornerCutX, frontZ);
    shape.lineTo(-halfW + cornerCutX, frontZ);
    shape.lineTo(-halfW, frontZ - cornerCutZ);
    shape.lineTo(-halfW, backZ + cornerCutZ);
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, T - bevelM * 2),
      bevelEnabled: bevelM > 0.0005,
      bevelThickness: bevelM,
      bevelSize: bevelM,
      bevelSegments: 2,
    });
    extrudeGeo.rotateX(Math.PI / 2);
    extrudeGeo.translate(0, topY - bevelM, 0);
    extrudeGeo.computeVertexNormals();
    extrudeGeo.computeBoundingBox();

    return {
      geometry: extrudeGeo,
      widthM: halfW * 2,
      depthM: frontZ - backZ,
      thicknessM: T,
      topY,
      frontZ,
    };
  }

  if (geometry.countertopProfile === 'polygonal') {
    const asymShift = ((geometry.asymmetry - 50) / 100) * 0.14;
    const peakX = W * asymShift;
    const peakZ = frontZ + Math.min(0.12, overhang * 0.65 + 0.04);

    const shape = new THREE.Shape();
    shape.moveTo(-halfW, backZ);
    shape.lineTo(halfW, backZ);
    shape.lineTo(halfW, frontZ - 0.03);
    shape.lineTo(peakX, peakZ);
    shape.lineTo(-halfW, frontZ - 0.02);
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, T - bevelM * 2),
      bevelEnabled: bevelM > 0.0005,
      bevelThickness: bevelM,
      bevelSize: bevelM,
      bevelSegments: 2,
    });
    extrudeGeo.rotateX(Math.PI / 2);
    extrudeGeo.translate(0, topY - bevelM, 0);
    extrudeGeo.computeVertexNormals();
    extrudeGeo.computeBoundingBox();

    return {
      geometry: extrudeGeo,
      widthM: halfW * 2,
      depthM: peakZ - backZ,
      thicknessM: T,
      topY,
      frontZ: peakZ,
    };
  }

  if (geometry.countertopProfile === 'chamfered') {
    const inset = Math.min(T * 0.75, 0.06);
    const tW = halfW;
    const bW = halfW - inset;
    const tF = frontZ;
    const bF = frontZ - inset;
    const tB = backZ;
    const bB = backZ + inset * 0.25;

    const vertices = [
      new THREE.Vector3(-tW, topY, tB),
      new THREE.Vector3(tW, topY, tB),
      new THREE.Vector3(tW, topY, tF),
      new THREE.Vector3(-tW, topY, tF),
      new THREE.Vector3(-bW, botY, bB),
      new THREE.Vector3(bW, botY, bB),
      new THREE.Vector3(bW, botY, bF),
      new THREE.Vector3(-bW, botY, bF),
    ];

    const pos: number[] = [];
    const uv: number[] = [];
    const addQuad = (a: number, b: number, c: number, d: number) => {
      const va = vertices[a];
      const vb = vertices[b];
      const vc = vertices[c];
      const vd = vertices[d];
      pos.push(
        va.x, va.y, va.z, vb.x, vb.y, vb.z, vc.x, vc.y, vc.z,
        va.x, va.y, va.z, vc.x, vc.y, vc.z, vd.x, vd.y, vd.z
      );
      uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    };

    addQuad(3, 2, 1, 0);
    addQuad(4, 5, 6, 7);
    addQuad(7, 6, 2, 3);
    addQuad(5, 4, 0, 1);
    addQuad(4, 7, 3, 0);
    addQuad(6, 5, 1, 2);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    geo.computeBoundingBox();

    return {
      geometry: geo,
      widthM: halfW * 2,
      depthM: frontZ - backZ,
      thicknessM: T,
      topY,
      frontZ,
    };
  }

  const shape = new THREE.Shape();
  shape.moveTo(-halfW, backZ);
  shape.lineTo(halfW, backZ);
  shape.lineTo(halfW, frontZ);
  shape.lineTo(-halfW, frontZ);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, T - bevelM * 2),
    bevelEnabled: bevelM > 0.0005,
    bevelThickness: bevelM,
    bevelSize: bevelM,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI / 2);
  geo.translate(0, topY - bevelM, 0);
  geo.computeVertexNormals();
  geo.computeBoundingBox();

  return {
    geometry: geo,
    widthM: halfW * 2,
    depthM: frontZ - backZ,
    thicknessM: T,
    topY,
    frontZ,
  };
}

/**
 * Generates left and right architectural side wing panels or desk leg structures.
 */
export function generateSidePanels(config: FurnitureConfig): GeneratedSidePanel[] {
  const { dimensions, geometry, finishing } = config;
  const structureStyle = resolveStructureStyle(config);

  if (geometry.sidePanelShape === 'open') return [];
  if (structureStyle === 'table-pedestal') return [];

  const W = dimensions.width / 100;
  const H = dimensions.height / 100;
  const D = dimensions.depth / 100;
  const baseH = dimensions.baseHeight / 100;
  const topT = dimensions.countertopThickness / 100;
  const overhang = dimensions.countertopOverhang / 100;
  const bevelM = geometry.cornerBevelMm / 1000;
  const gapM = finishing.panelGapMm / 1000;

  const yBot = structureStyle === 'desk-open' ? 0.0 : baseH;
  const yTop = H - topT;
  const zBack = -D / 2;
  const zFront = D / 2 - Math.min(overhang * 0.55, D * 0.16);
  const wingTilt = THREE.MathUtils.degToRad(geometry.sidePanelAngleDeg);
  const plateThick = 0.026;

  // Sculptural open-legroom desk leg geometries (blade / truss / cyber)
  if (structureStyle === 'desk-open') {
    const legStyle = geometry.deskLegStyle ?? 'blade';
    const buildDeskLeg = (side: 'left' | 'right'): GeneratedSidePanel => {
      const sign = side === 'left' ? -1 : 1;
      const xOuter = sign * (W / 2 - 0.04);
      const xTopLeg = sign * (W / 2 - 0.06);
      const xBotLeg = sign * (W / 2 - 0.04 - Math.sin(wingTilt) * 0.18);

      let geo: THREE.BufferGeometry;

      if (legStyle === 'truss') {
        // Industrial exposed geometric V-truss leg frame
        const strutA = [
          new THREE.Vector3(xBotLeg, 0, -D * 0.32),
          new THREE.Vector3(xBotLeg, 0, -D * 0.2),
          new THREE.Vector3(xTopLeg, yTop, zFront * 0.85),
          new THREE.Vector3(xTopLeg, yTop, zFront * 0.65),
        ];
        const strutB = [
          new THREE.Vector3(xBotLeg, 0, D * 0.22),
          new THREE.Vector3(xBotLeg, 0, D * 0.34),
          new THREE.Vector3(xTopLeg, yTop, zBack * 0.72),
          new THREE.Vector3(xTopLeg, yTop, zBack * 0.92),
        ];
        const footBar = [
          new THREE.Vector3(xBotLeg, 0, -D * 0.36),
          new THREE.Vector3(xBotLeg, 0, D * 0.36),
          new THREE.Vector3(xBotLeg, 0.045, D * 0.34),
          new THREE.Vector3(xBotLeg, 0.045, -D * 0.34),
        ];
        const ordered = (pts: THREE.Vector3[]) =>
          side === 'left' ? pts : [...pts].reverse();
        const g1 = buildThickPolygonalPlate(ordered(strutA), 0.036, bevelM, 0);
        const g2 = buildThickPolygonalPlate(ordered(strutB), 0.036, bevelM, 0);
        const g3 = buildThickPolygonalPlate(ordered(footBar), 0.044, bevelM, 0);
        geo = mergeFlatGeometries([g1, g2, g3]);
      } else if (legStyle === 'cyber') {
        // Sharp futuristic Z-wing angular side support
        const midY = yTop * 0.52;
        const pBL = new THREE.Vector3(xBotLeg, 0, -D * 0.34);
        const pBR = new THREE.Vector3(xBotLeg, 0, -D * 0.12);
        const pMidF = new THREE.Vector3(xOuter + sign * 0.03, midY, D * 0.36);
        const pMidB = new THREE.Vector3(xOuter + sign * 0.02, midY, D * 0.06);
        const pTL = new THREE.Vector3(xTopLeg, yTop, -D * 0.42);
        const pTR = new THREE.Vector3(xTopLeg, yTop, D * 0.42);

        const q1 =
          side === 'left'
            ? [pBL, pBR, pMidF, pMidB]
            : [pBR, pBL, pMidB, pMidF];
        const q2 =
          side === 'left'
            ? [pMidB, pMidF, pTR, pTL]
            : [pMidF, pMidB, pTL, pTR];
        const g1 = buildThickPolygonalPlate(q1, 0.032, bevelM, 0);
        const g2 = buildThickPolygonalPlate(q2, 0.032, bevelM, 0);
        geo = mergeFlatGeometries([g1, g2]);
      } else {
        // 'blade' tapered angular architectural leg wing
        const quad =
          side === 'left'
            ? [
                new THREE.Vector3(xBotLeg, 0, -D * 0.24),
                new THREE.Vector3(xBotLeg, 0, D * 0.18),
                new THREE.Vector3(xTopLeg, yTop, zFront * 0.92),
                new THREE.Vector3(xTopLeg, yTop, zBack * 0.92),
              ]
            : [
                new THREE.Vector3(xBotLeg, 0, D * 0.18),
                new THREE.Vector3(xBotLeg, 0, -D * 0.24),
                new THREE.Vector3(xTopLeg, yTop, zBack * 0.92),
                new THREE.Vector3(xTopLeg, yTop, zFront * 0.92),
              ];
        geo = buildThickPolygonalPlate(quad, 0.034, bevelM, gapM * 0.4);
      }

      return {
        geometry: geo,
        center: new THREE.Vector3(xOuter, yTop / 2, 0),
        side,
      };
    };

    return [buildDeskLeg('left'), buildDeskLeg('right')];
  }

  const buildSide = (side: 'left' | 'right'): GeneratedSidePanel => {
    const sign = side === 'left' ? -1 : 1;
    const xOuter = sign * (W / 2 + 0.004);
    const xTaper = sign * (W / 2 - Math.sin(wingTilt) * (yTop - yBot) * 0.35);

    let geo: THREE.BufferGeometry;

    if (geometry.sidePanelShape === 'faceted') {
      const midY = yBot + (yTop - yBot) * 0.48;
      const midZ = (zBack + zFront) * 0.5 + 0.04;
      const peakX = xOuter + sign * (geometry.panelDepthCm / 100) * 0.32;

      const pBL = new THREE.Vector3(xOuter, yBot, zBack);
      const pBR = new THREE.Vector3(xOuter, yBot, zFront);
      const pTL = new THREE.Vector3(xTaper, yTop, zBack);
      const pTR = new THREE.Vector3(xTaper, yTop, zFront + 0.03);
      const pMid = new THREE.Vector3(peakX, midY, midZ);

      const tris =
        side === 'left'
          ? [
              [pBL, pBR, pMid],
              [pBR, pTR, pMid],
              [pTR, pTL, pMid],
              [pTL, pBL, pMid],
            ]
          : [
              [pBR, pBL, pMid],
              [pTR, pBR, pMid],
              [pTL, pTR, pMid],
              [pBL, pTL, pMid],
            ];

      const plates = tris.map((tri) =>
        buildThickPolygonalPlate(tri, plateThick, bevelM, gapM * 0.5)
      );
      geo = mergeFlatGeometries(plates);
    } else if (geometry.sidePanelShape === 'angular' || geometry.sidePanelShape === 'tapered') {
      const zBotFront =
        geometry.sidePanelShape === 'tapered' ? zFront - 0.12 : zFront + 0.02;
      const zTopFront =
        geometry.sidePanelShape === 'angular'
          ? zFront + Math.min(0.14, (geometry.panelDepthCm / 100) * 0.65)
          : zFront;

      const quad =
        side === 'left'
          ? [
              new THREE.Vector3(xOuter, yBot, zBack),
              new THREE.Vector3(xOuter, yBot, zBotFront),
              new THREE.Vector3(xTaper, yTop, zTopFront),
              new THREE.Vector3(xTaper, yTop, zBack),
            ]
          : [
              new THREE.Vector3(xOuter, yBot, zBotFront),
              new THREE.Vector3(xOuter, yBot, zBack),
              new THREE.Vector3(xTaper, yTop, zBack),
              new THREE.Vector3(xTaper, yTop, zTopFront),
            ];

      geo = buildThickPolygonalPlate(quad, plateThick, bevelM, gapM * 0.6);
    } else {
      const quad =
        side === 'left'
          ? [
              new THREE.Vector3(xOuter, yBot, zBack),
              new THREE.Vector3(xOuter, yBot, zFront),
              new THREE.Vector3(xOuter, yTop, zFront),
              new THREE.Vector3(xOuter, yTop, zBack),
            ]
          : [
              new THREE.Vector3(xOuter, yBot, zFront),
              new THREE.Vector3(xOuter, yBot, zBack),
              new THREE.Vector3(xOuter, yTop, zBack),
              new THREE.Vector3(xOuter, yTop, zFront),
            ];
      geo = buildThickPolygonalPlate(quad, plateThick, bevelM, gapM * 0.6);
    }

    return {
      geometry: geo,
      center: new THREE.Vector3(xOuter, (yBot + yTop) / 2, (zBack + zFront) / 2),
      side,
    };
  };

  return [buildSide('left'), buildSide('right')];
}

/**
 * Calculates live technical measurements and panel schedule from the current configuration.
 */
export function calculateFurnitureMetrics(
  config: FurnitureConfig,
  panels?: GeneratedFrontPanel[]
): CalculatedMetrics {
  const { dimensions, geometry } = config;
  const topWidth = Math.round(dimensions.width + dimensions.countertopOverhang * 0.7);
  const topDepth = Math.round(
    dimensions.depth +
      dimensions.countertopOverhang *
        (geometry.countertopProfile === 'polygonal' ? 0.95 : 0.55)
  );
  const baseWidth = Math.round(Math.max(30, dimensions.width - 14));
  const baseDepth = Math.round(Math.max(25, dimensions.depth - 12));
  const facadeHeight = Math.max(
    12,
    dimensions.height - dimensions.baseHeight - dimensions.countertopThickness
  );

  const panelList = panels ?? generateFrontPanels(config);
  const totalArea = panelList.reduce((acc, p) => acc + p.areaM2, 0);
  const avgPanelW =
    panelList.length > 0
      ? Math.round((dimensions.width / panelList.length) * 10) / 10
      : dimensions.width;

  const topAreaM2 = (topWidth / 100) * (topDepth / 100);
  const steelShellKg = (totalArea + (facadeHeight / 100) * (dimensions.depth / 100) * 1.6) * 24;
  const chassisKg = (dimensions.width / 100) * 26;
  const topKg = topAreaM2 * (dimensions.countertopThickness * 3.8);
  const estimatedWeightKg = Math.round(steelShellKg + chassisKg + topKg);

  return {
    widthCm: dimensions.width,
    heightCm: dimensions.height,
    depthCm: dimensions.depth,
    countertopWidthCm: topWidth,
    countertopDepthCm: topDepth,
    countertopThicknessCm: dimensions.countertopThickness,
    baseWidthCm: baseWidth,
    baseDepthCm: baseDepth,
    baseHeightCm: dimensions.baseHeight,
    facadeHeightCm: facadeHeight,
    frontPanelCount: panelList.length,
    avgPanelWidthCm: avgPanelW,
    totalFacadeAreaM2: Math.round(totalArea * 100) / 100,
    estimatedWeightKg,
    panelDetails: panelList.map((p) => ({
      index: p.index,
      name: `Facet F-${String(p.index + 1).padStart(2, '0')}`,
      widthCm: p.widthCm,
      heightCm: p.heightCm,
      depthOffsetCm: p.depthOffsetCm,
      areaM2: Math.round(p.areaM2 * 100) / 100,
      materialName: p.material.name,
      isAccent: p.isAccent,
    })),
  };
}
