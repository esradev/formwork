import * as THREE from 'three';
import { TexturePattern } from '@/src/types/furniture';

interface TextureBundle {
  map?: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
}

const textureCache = new Map<TexturePattern, TextureBundle>();
let radialGlowTexture: THREE.CanvasTexture | null = null;

function makeCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }
  return [canvas, ctx];
}

function configureTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  repeatX = 2,
  repeatY = 2
): THREE.CanvasTexture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function buildBrushedMetal(): TextureBundle {
  const size = 512;
  const [albedoCanvas, aCtx] = makeCanvas(size);
  const [roughCanvas, rCtx] = makeCanvas(size);

  aCtx.fillStyle = '#f2f2f2';
  aCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#b0b0b0';
  rCtx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random brushed streaks
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 2200; i++) {
    const y = rand() * size;
    const x = rand() * size;
    const len = 40 + rand() * 240;
    const v = Math.floor(215 + rand() * 40);
    const rv = Math.floor(140 + rand() * 85);

    aCtx.strokeStyle = `rgba(${v},${v},${v},0.18)`;
    aCtx.lineWidth = 0.6 + rand() * 1.2;
    aCtx.beginPath();
    aCtx.moveTo(x, y);
    aCtx.lineTo(x + len, y);
    aCtx.stroke();

    rCtx.strokeStyle = `rgba(${rv},${rv},${rv},0.28)`;
    rCtx.lineWidth = 0.7 + rand() * 1.1;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + len, y);
    rCtx.stroke();
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(albedoCanvas), true, 2, 2),
    roughnessMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 2, 2),
    bumpMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 2, 2),
  };
}

function buildPowderCoat(): TextureBundle {
  const size = 256;
  const [roughCanvas, rCtx] = makeCanvas(size);

  const imgData = rCtx.createImageData(size, size);
  let seed = 4201;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < imgData.data.length; i += 4) {
    const n = Math.floor(175 + rand() * 65);
    imgData.data[i] = n;
    imgData.data[i + 1] = n;
    imgData.data[i + 2] = n;
    imgData.data[i + 3] = 255;
  }
  rCtx.putImageData(imgData, 0, 0);

  return {
    roughnessMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 4, 4),
    bumpMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 4, 4),
  };
}

function buildWoodGrain(): TextureBundle {
  const size = 512;
  const [albedoCanvas, aCtx] = makeCanvas(size);
  const [roughCanvas, rCtx] = makeCanvas(size);

  aCtx.fillStyle = '#e5dcd2';
  aCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#b8b8b8';
  rCtx.fillRect(0, 0, size, size);

  let seed = 9187;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 420; i++) {
    const y = (i / 420) * size;
    const tone = Math.floor(155 + Math.sin(i * 0.14) * 35 + rand() * 35);
    const rTone = Math.floor(145 + rand() * 75);

    aCtx.strokeStyle = `rgba(${tone},${Math.floor(tone * 0.94)},${Math.floor(tone * 0.88)},0.35)`;
    aCtx.lineWidth = 1 + rand() * 2.5;
    aCtx.beginPath();
    aCtx.moveTo(0, y);
    const amp = 4 + rand() * 10;
    const freq = 0.015 + rand() * 0.02;
    for (let x = 0; x <= size; x += 32) {
      aCtx.lineTo(x, y + Math.sin(x * freq + i) * amp);
    }
    aCtx.stroke();

    rCtx.strokeStyle = `rgba(${rTone},${rTone},${rTone},0.3)`;
    rCtx.lineWidth = 1 + rand() * 2;
    rCtx.beginPath();
    rCtx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      rCtx.lineTo(x, y + Math.sin(x * freq + i) * amp);
    }
    rCtx.stroke();
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(albedoCanvas), true, 1.5, 1.5),
    roughnessMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 1.5, 1.5),
    bumpMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 1.5, 1.5),
  };
}

function buildMarbleVein(): TextureBundle {
  const size = 512;
  const [albedoCanvas, aCtx] = makeCanvas(size);
  const [roughCanvas, rCtx] = makeCanvas(size);

  aCtx.fillStyle = '#dedede';
  aCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#404040';
  rCtx.fillRect(0, 0, size, size);

  let seed = 7717;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Soft cloudy patches
  for (let i = 0; i < 65; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const radius = 40 + rand() * 110;
    const grad = aCtx.createRadialGradient(cx, cy, 4, cx, cy, radius);
    const shade = rand() > 0.5 ? 245 : 195;
    grad.addColorStop(0, `rgba(${shade},${shade},${shade},0.16)`);
    grad.addColorStop(1, 'rgba(220,220,220,0)');
    aCtx.fillStyle = grad;
    aCtx.fillRect(0, 0, size, size);
  }

  // Crisp mineral veins
  for (let v = 0; v < 18; v++) {
    let x = rand() * size;
    let y = rand() * size;
    aCtx.strokeStyle = v % 3 === 0 ? 'rgba(255,255,255,0.65)' : 'rgba(130,130,135,0.4)';
    aCtx.lineWidth = 0.6 + rand() * 1.8;
    aCtx.beginPath();
    aCtx.moveTo(x, y);

    rCtx.strokeStyle = 'rgba(140,140,140,0.4)';
    rCtx.lineWidth = 1.0;
    rCtx.beginPath();
    rCtx.moveTo(x, y);

    const angleBase = rand() * Math.PI * 2;
    for (let s = 0; s < 24; s++) {
      const angle = angleBase + (rand() - 0.5) * 1.1;
      x += Math.cos(angle) * 26;
      y += Math.sin(angle) * 26;
      aCtx.lineTo(x, y);
      rCtx.lineTo(x, y);
    }
    aCtx.stroke();
    rCtx.stroke();
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(albedoCanvas), true, 1.2, 1.2),
    roughnessMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 1.2, 1.2),
  };
}

export function getTextureBundle(pattern: TexturePattern): TextureBundle {
  if (pattern === 'none') return {};
  const existing = textureCache.get(pattern);
  if (existing) return existing;

  let bundle: TextureBundle = {};
  switch (pattern) {
    case 'brushed-metal':
      bundle = buildBrushedMetal();
      break;
    case 'powder-coat':
      bundle = buildPowderCoat();
      break;
    case 'wood-grain':
      bundle = buildWoodGrain();
      break;
    case 'marble-vein':
      bundle = buildMarbleVein();
      break;
  }

  textureCache.set(pattern, bundle);
  return bundle;
}

export function getRadialGlowTexture(): THREE.CanvasTexture {
  if (radialGlowTexture) return radialGlowTexture;
  const size = 256;
  const [canvas, ctx] = makeCanvas(size);
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  radialGlowTexture = new THREE.CanvasTexture(canvas);
  radialGlowTexture.colorSpace = THREE.SRGBColorSpace;
  radialGlowTexture.needsUpdate = true;
  return radialGlowTexture;
}
