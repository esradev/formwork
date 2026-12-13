import { useEffect } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { ContactShadows, Grid } from '@react-three/drei';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { StudioTheme } from '@/src/types/configurator';

interface StudioEnvironmentProps {
  theme: StudioTheme;
  showGrid: boolean;
  isSoftwareGl: boolean;
}

export function StudioEnvironment({
  theme,
  showGrid,
  isSoftwareGl,
}: StudioEnvironmentProps) {
  const { gl, scene } = useThree();

  // Procedural studio IBL reflections (zero external HDR fetch)
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      envRT.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);

  const isDark = theme === 'dark-gallery';
  const bgColor = isDark ? '#121518' : '#262320';
  const floorColor = isDark ? '#15181C' : '#2D2925';

  useEffect(() => {
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.FogExp2(bgColor, 0.042);
  }, [scene, bgColor]);

  return (
    <group>
      {/* 3-Point Architectural Lighting Rig */}
      <hemisphereLight
        args={[isDark ? '#DCE6F2' : '#FFF4E6', isDark ? '#181A1E' : '#282420', 0.55]}
      />

      {/* Warm Key Light with tight orthographic shadow frustum */}
      <directionalLight
        position={[3.8, 5.2, 4.4]}
        intensity={isDark ? 2.1 : 2.35}
        color={isDark ? '#FFF2E0' : '#FFEAD2'}
        castShadow={!isSoftwareGl}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
      />

      {/* Cool Fill Light */}
      <directionalLight
        position={[-4.5, 3.0, 2.5]}
        intensity={0.75}
        color="#B8CCE0"
      />

      {/* Crisp Rim / Backlight to accentuate polygonal bevels */}
      <directionalLight
        position={[-1.5, 4.0, -4.5]}
        intensity={1.25}
        color="#FFE2C4"
      />

      {/* Studio Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.001, 0]}
        receiveShadow={!isSoftwareGl}
      >
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial
          color={floorColor}
          roughness={isDark ? 0.78 : 0.68}
          metalness={0.08}
        />
      </mesh>

      {/* Soft Contact Grounding Shadow */}
      {!isSoftwareGl && (
        <ContactShadows
          position={[0, 0.001, 0]}
          opacity={isDark ? 0.58 : 0.42}
          scale={8}
          blur={2.1}
          far={2.2}
          resolution={512}
          color="#050608"
        />
      )}

      {/* Architectural Reference Grid */}
      {showGrid && (
        <Grid
          position={[0, 0.002, 0]}
          args={[16, 16]}
          cellSize={0.25}
          cellThickness={0.55}
          cellColor={isDark ? '#262B31' : '#3C3630'}
          sectionSize={1.0}
          sectionThickness={1.0}
          sectionColor={isDark ? '#383F48' : '#524940'}
          fadeDistance={11}
          fadeStrength={1.6}
          infiniteGrid
        />
      )}
    </group>
  );
}
