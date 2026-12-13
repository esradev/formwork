import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import {
  OrbitControls,
  OrthographicCamera,
  PerspectiveCamera,
} from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CameraPreset, ProjectionMode } from '@/src/types/configurator';

interface CameraControllerProps {
  preset: CameraPreset;
  triggerId: number;
  presetTransitionKey: number;
  projectionMode: ProjectionMode;
  furnitureWidthM: number;
  furnitureHeightM: number;
  furnitureDepthM: number;
}

export function CameraController({
  preset,
  triggerId,
  presetTransitionKey,
  projectionMode,
  furnitureWidthM,
  furnitureHeightM,
  furnitureDepthM,
}: CameraControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const perspRef = useRef<THREE.PerspectiveCamera | null>(null);
  const orthoRef = useRef<THREE.OrthographicCamera | null>(null);
  const activeTweenRef = useRef<gsap.core.Tween[]>([]);
  const { camera, size } = useThree();

  const stopActiveTweens = () => {
    activeTweenRef.current.forEach((tw) => tw.kill());
    activeTweenRef.current = [];
  };

  // Smooth GSAP camera framing when preset or triggerId changes
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const span = Math.max(furnitureWidthM, furnitureDepthM * 1.45, furnitureHeightM * 1.45);
    const dist = Math.max(1.35, span * 1.4);
    const targetY = furnitureHeightM * 0.46;

    const targetPos = new THREE.Vector3(0, targetY, 0);
    const camPos = new THREE.Vector3();

    switch (preset) {
      case 'front':
        camPos.set(0, targetY + 0.12, dist * 1.05);
        break;
      case 'side':
        camPos.set(dist * 1.05, targetY + 0.15, 0.08);
        break;
      case 'top':
        camPos.set(0.01, dist * 1.25, 0.35);
        break;
      case 'detail':
        camPos.set(furnitureWidthM * 0.35, targetY + 0.25, dist * 0.68);
        break;
      case 'perspective':
      default:
        camPos.set(dist * 0.56, targetY + dist * 0.32, dist * 0.86);
        break;
    }

    stopActiveTweens();

    const tw1 = gsap.to(camera.position, {
      x: camPos.x,
      y: camPos.y,
      z: camPos.z,
      duration: 0.72,
      ease: 'power3.out',
      onUpdate: () => {
        controls.update();
      },
    });

    const tw2 = gsap.to(controls.target, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: 0.72,
      ease: 'power3.out',
      onUpdate: () => {
        controls.update();
      },
    });

    activeTweenRef.current = [tw1, tw2];

    if (projectionMode === 'orthographic' && orthoRef.current) {
      const minDim = Math.min(size.width, size.height);
      const targetZoom = Math.max(80, Math.min(340, (minDim * 0.55) / span));
      const tw3 = gsap.to(orthoRef.current, {
        zoom: targetZoom,
        duration: 0.6,
        ease: 'power3.out',
        onUpdate: () => {
          orthoRef.current?.updateProjectionMatrix();
        },
      });
      activeTweenRef.current.push(tw3);
    }

    return () => {
      stopActiveTweens();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, triggerId, presetTransitionKey, projectionMode]);

  const initialSpan = Math.max(furnitureWidthM, 2.2);
  const orthoZoom = Math.max(90, Math.min(320, (Math.min(size.width, size.height) * 0.52) / initialSpan));

  return (
    <>
      {projectionMode === 'perspective' ? (
        <PerspectiveCamera
          ref={perspRef}
          makeDefault
          fov={38}
          near={0.05}
          far={60}
          position={[2.4, 1.55, 3.2]}
        />
      ) : (
        <OrthographicCamera
          ref={orthoRef}
          makeDefault
          zoom={orthoZoom}
          near={-20}
          far={60}
          position={[2.4, 1.55, 3.2]}
        />
      )}

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        minDistance={0.65}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2 - 0.02}
        minPolarAngle={0.06}
        target={[0, 0.5, 0]}
        onStart={stopActiveTweens}
      />
    </>
  );
}
