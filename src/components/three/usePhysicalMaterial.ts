import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { getTextureBundle } from '@/src/lib/materials/proceduralTextures';
import { MaterialSpec } from '@/src/types/furniture';

export function usePhysicalMaterial(spec: MaterialSpec): THREE.MeshPhysicalMaterial {
  const bundle = useMemo(() => getTextureBundle(spec.texture), [spec.texture]);
  const isTransparent = Boolean(spec.transparent) || (spec.opacity !== undefined && spec.opacity < 1);

  const material = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(spec.color),
      metalness: spec.metalness,
      roughness: spec.roughness,
      reflectivity: spec.reflectivity,
      clearcoat: spec.clearcoat,
      clearcoatRoughness: Math.max(0.06, spec.roughness * 0.4),
      anisotropy: spec.anisotropy,
      map: bundle.map ?? null,
      roughnessMap: bundle.roughnessMap ?? null,
      bumpMap: bundle.bumpMap ?? null,
      bumpScale: bundle.bumpMap ? 0.0025 : 0,
      envMapIntensity: isTransparent ? 1.5 : 1.15,
      transparent: isTransparent,
      opacity: spec.opacity ?? 1,
      ior: isTransparent ? 1.52 : 1.5,
      depthWrite: !isTransparent,
    });
  }, [
    spec.color,
    spec.metalness,
    spec.roughness,
    spec.reflectivity,
    spec.clearcoat,
    spec.anisotropy,
    spec.opacity,
    isTransparent,
    bundle,
  ]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  return material;
}
