import * as THREE from 'three';

/**
 * Computes area of a 3D convex polygon (in m^2).
 */
export function computePolygonArea(vertices: THREE.Vector3[]): number {
  if (vertices.length < 3) return 0;
  let area = 0;
  const v0 = vertices[0];
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const cross = new THREE.Vector3();
  for (let i = 1; i < vertices.length - 1; i++) {
    e1.subVectors(vertices[i], v0);
    e2.subVectors(vertices[i + 1], v0);
    cross.crossVectors(e1, e2);
    area += 0.5 * cross.length();
  }
  return area;
}

/**
 * Builds a watertight, flat-faceted solid polygonal metal plate from a 3D convex polygon
 * (oriented counter-clockwise looking against its outward face normal).
 * Supports architectural seam gaps and chamfered edge bevels with clean planar UVs.
 */
export function buildThickPolygonalPlate(
  polygon: THREE.Vector3[],
  thickness: number,
  bevel: number,
  gapInset: number,
  extrudeDir?: THREE.Vector3
): THREE.BufferGeometry {
  const nVerts = polygon.length;
  if (nVerts < 3) {
    return new THREE.BoxGeometry(0.1, 0.1, 0.02);
  }

  // Compute centroid & outward normal
  const centroid = new THREE.Vector3();
  for (const p of polygon) centroid.add(p);
  centroid.divideScalar(nVerts);

  const e1 = new THREE.Vector3().subVectors(polygon[1], polygon[0]);
  const e2 = new THREE.Vector3().subVectors(polygon[2], polygon[0]);
  const normal = new THREE.Vector3().crossVectors(e1, e2).normalize();
  if (normal.lengthSq() < 1e-8) {
    normal.set(0, 0, 1);
  }

  // Build local orthonormal tangent frame for clean UVs
  const worldUp = Math.abs(normal.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3().crossVectors(worldUp, normal).normalize();
  const bitangent = new THREE.Vector3().crossVectors(normal, tangent).normalize();

  // Apply gap inset toward centroid
  const insetPts = polygon.map((p) => {
    const dirToCenter = new THREE.Vector3().subVectors(centroid, p);
    const dist = dirToCenter.length();
    if (dist < 1e-5) return p.clone();
    const clampedGap = Math.min(gapInset, dist * 0.25);
    return p.clone().addScaledVector(dirToCenter.normalize(), clampedGap);
  });

  // Effective chamfer bevel
  const maxAllowedBevel = Math.min(thickness * 0.4, 0.018);
  const effBevel = Math.max(0, Math.min(bevel, maxAllowedBevel));
  const backDir = extrudeDir
    ? extrudeDir.clone().normalize()
    : normal.clone().negate();

  // Outer perimeter (stepped back slightly if beveled)
  const outerPts = insetPts.map((p) =>
    effBevel > 0 ? p.clone().addScaledVector(backDir, effBevel) : p.clone()
  );

  // Inner front face (inset in plane if beveled)
  const innerPts =
    effBevel > 0
      ? insetPts.map((p) => {
          const dirToCenter = new THREE.Vector3().subVectors(centroid, p);
          const dist = dirToCenter.length();
          if (dist < 1e-5) return p.clone();
          const step = Math.min(effBevel * 0.95, dist * 0.28);
          return p.clone().addScaledVector(dirToCenter.normalize(), step);
        })
      : outerPts;

  // Back perimeter
  const backPts = outerPts.map((p) =>
    p.clone().addScaledVector(backDir, Math.max(0.008, thickness - effBevel))
  );

  const positions: number[] = [];
  const uvs: number[] = [];

  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);

    // Project onto facet tangent/bitangent in meters
    const pa = a.clone().sub(centroid);
    const pb = b.clone().sub(centroid);
    const pc = c.clone().sub(centroid);
    uvs.push(
      pa.dot(tangent) + 0.5,
      pa.dot(bitangent) + 0.5,
      pb.dot(tangent) + 0.5,
      pb.dot(bitangent) + 0.5,
      pc.dot(tangent) + 0.5,
      pc.dot(bitangent) + 0.5
    );
  };

  // 1. Front face fan
  for (let i = 1; i < nVerts - 1; i++) {
    pushTri(innerPts[0], innerPts[i], innerPts[i + 1]);
  }

  // 2. Chamfer bevel strip (if beveled)
  if (effBevel > 0.0004) {
    for (let i = 0; i < nVerts; i++) {
      const next = (i + 1) % nVerts;
      pushTri(outerPts[i], outerPts[next], innerPts[next]);
      pushTri(outerPts[i], innerPts[next], innerPts[i]);
    }
  }

  // 3. Side thickness perimeter walls
  for (let i = 0; i < nVerts; i++) {
    const next = (i + 1) % nVerts;
    pushTri(backPts[i], backPts[next], outerPts[next]);
    pushTri(backPts[i], outerPts[next], outerPts[i]);
  }

  // 4. Back face fan (reversed winding)
  for (let i = 1; i < nVerts - 1; i++) {
    pushTri(backPts[0], backPts[i + 1], backPts[i]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

/**
 * Merges multiple non-indexed BufferGeometries that share position, normal, and uv attributes.
 */
export function mergeFlatGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  if (geos.length === 0) return new THREE.BoxGeometry(0.01, 0.01, 0.01);
  if (geos.length === 1) return geos[0];

  let totalVerts = 0;
  for (const g of geos) {
    totalVerts += g.attributes.position.count;
  }

  const posArr = new Float32Array(totalVerts * 3);
  const normArr = new Float32Array(totalVerts * 3);
  const uvArr = new Float32Array(totalVerts * 2);

  let offset = 0;
  for (const g of geos) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const u = g.attributes.uv;
    posArr.set(p.array as Float32Array, offset * 3);
    if (n) normArr.set(n.array as Float32Array, offset * 3);
    if (u) uvArr.set(u.array as Float32Array, offset * 2);
    offset += p.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  return merged;
}

export function disposeGeometry(geo?: THREE.BufferGeometry | null): void {
  if (geo) geo.dispose();
}
