import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { CameraController } from './CameraController';
import { FurnitureGenerator } from './FurnitureGenerator';
import { StudioEnvironment } from './StudioEnvironment';

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function ScreenshotBridge() {
  const { gl, scene, camera } = useThree();
  const setCaptureScreenshotFn = useConfiguratorStore((s) => s.setCaptureScreenshotFn);

  useEffect(() => {
    const capture = () => {
      try {
        gl.render(scene, camera);
        return gl.domElement.toDataURL('image/png');
      } catch {
        return null;
      }
    };
    setCaptureScreenshotFn(capture);
    return () => setCaptureScreenshotFn(null);
  }, [gl, scene, camera, setCaptureScreenshotFn]);

  return null;
}

export function FurnitureScene() {
  const [contextLost, setContextLost] = useState(false);
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);

  const config = useConfiguratorStore((s) => s.config);
  const studioTheme = useConfiguratorStore((s) => s.studioTheme);
  const showGrid = useConfiguratorStore((s) => s.showGrid);
  const cameraPreset = useConfiguratorStore((s) => s.cameraPreset);
  const cameraTriggerId = useConfiguratorStore((s) => s.cameraTriggerId);
  const presetTransitionKey = useConfiguratorStore((s) => s.presetTransitionKey);
  const projectionMode = useConfiguratorStore((s) => s.projectionMode);
  const setSelectedPart = useConfiguratorStore((s) => s.setSelectedPart);

  const { t } = useTranslation();

  if (contextLost) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#121518] text-[#A1A1AA] p-6 text-center">
        <p className="text-sm font-medium text-[#F5F5F5] mb-2">
          {t.viewport.contextInterrupted}
        </p>
        <p className="text-xs max-w-md mb-4">
          {t.viewport.contextSuspended}
        </p>
        <button
          type="button"
          onClick={() => setContextLost(false)}
          className="px-4 py-2 text-xs font-medium bg-[#D9A66C] text-[#111315] rounded hover:bg-[#e5b780] transition-colors"
        >
          {t.viewport.restoreScene}
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows={!isSoftwareGl}
        dpr={isSoftwareGl ? 1 : [1, 2]}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onPointerMissed={() => setSelectedPart(null)}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          const dom = gl.domElement;
          dom.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          dom.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <StudioEnvironment
          theme={studioTheme}
          showGrid={showGrid}
          isSoftwareGl={isSoftwareGl}
        />

        <CameraController
          preset={cameraPreset}
          triggerId={cameraTriggerId}
          presetTransitionKey={presetTransitionKey}
          projectionMode={projectionMode}
          furnitureWidthM={config.dimensions.width / 100}
          furnitureHeightM={config.dimensions.height / 100}
          furnitureDepthM={config.dimensions.depth / 100}
        />

        <FurnitureGenerator isSoftwareGl={isSoftwareGl} />
        <ScreenshotBridge />
      </Canvas>
    </div>
  );
}
