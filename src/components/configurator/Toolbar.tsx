import {
  Box,
  Compass,
  Grid3x3,
  Layers,
  RotateCcw,
  Ruler,
  SunMedium,
} from 'lucide-react';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { CameraPreset } from '@/src/types/configurator';

export function Toolbar() {
  const cameraPreset = useConfiguratorStore((s) => s.cameraPreset);
  const projectionMode = useConfiguratorStore((s) => s.projectionMode);
  const showGrid = useConfiguratorStore((s) => s.showGrid);
  const showDimensions = useConfiguratorStore((s) => s.showDimensions);
  const studioTheme = useConfiguratorStore((s) => s.studioTheme);
  const explodedView = useConfiguratorStore((s) => s.explodedView);

  const triggerCameraPreset = useConfiguratorStore((s) => s.triggerCameraPreset);
  const setProjectionMode = useConfiguratorStore((s) => s.setProjectionMode);
  const toggleGrid = useConfiguratorStore((s) => s.toggleGrid);
  const toggleDimensions = useConfiguratorStore((s) => s.toggleDimensions);
  const toggleStudioTheme = useConfiguratorStore((s) => s.toggleStudioTheme);
  const setExplodedView = useConfiguratorStore((s) => s.setExplodedView);

  const { t } = useTranslation();

  const CAMERA_VIEWS: Array<{ id: CameraPreset; label: string }> = [
    { id: 'perspective', label: t.toolbar.perspective3D },
    { id: 'front', label: t.toolbar.front },
    { id: 'side', label: t.toolbar.side },
    { id: 'top', label: t.toolbar.top },
  ];

  return (
    <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 bg-[#1B1E21]/95 border border-[#353A40] rounded-md px-2 py-1.5 shadow-lg">
      {/* Camera View Presets */}
      <div className="flex items-center gap-0.5 pe-1.5 border-e border-[#353A40]">
        {CAMERA_VIEWS.map((view) => {
          const active = cameraPreset === view.id;
          return (
            <button
              key={view.id}
              type="button"
              onClick={() => triggerCameraPreset(view.id)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#D9A66C] text-[#111315] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A]'
              }`}
            >
              {view.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => triggerCameraPreset('perspective')}
          title={t.toolbar.resetCamera}
          aria-label={t.toolbar.resetCamera}
          className="p-1.5 text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A] rounded-sm transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Projection Toggle (Perspective / Orthographic) */}
      <button
        type="button"
        onClick={() =>
          setProjectionMode(
            projectionMode === 'perspective' ? 'orthographic' : 'perspective'
          )
        }
        title={t.toolbar.toggleProjection}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
          projectionMode === 'orthographic'
            ? 'bg-[#D9A66C]/20 text-[#D9A66C] border border-[#D9A66C]/50'
            : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A]'
        }`}
      >
        {projectionMode === 'perspective' ? (
          <Compass className="w-3.5 h-3.5" />
        ) : (
          <Box className="w-3.5 h-3.5" />
        )}
        <span className="hidden sm:inline">
          {projectionMode === 'perspective' ? t.toolbar.persp : t.toolbar.ortho}
        </span>
      </button>

      {/* Grid Toggle */}
      <button
        type="button"
        onClick={toggleGrid}
        title={t.toolbar.toggleGrid}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
          showGrid
            ? 'bg-[#22262A] text-[#F5F5F5] border border-[#4B525A]'
            : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A]'
        }`}
      >
        <Grid3x3 className="w-3.5 h-3.5" />
        <span className="hidden md:inline">{t.toolbar.grid}</span>
      </button>

      {/* Dimensions Toggle */}
      <button
        type="button"
        onClick={toggleDimensions}
        title={t.toolbar.toggleDims}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
          showDimensions
            ? 'bg-[#22262A] text-[#D9A66C] border border-[#D9A66C]/40'
            : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A]'
        }`}
      >
        <Ruler className="w-3.5 h-3.5" />
        <span className="hidden md:inline">{t.toolbar.dims}</span>
      </button>

      {/* Studio Lighting Theme Toggle */}
      <button
        type="button"
        onClick={toggleStudioTheme}
        title={t.toolbar.toggleTheme}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
          studioTheme === 'warm-showroom'
            ? 'bg-[#22262A] text-[#D9A66C] border border-[#D9A66C]/40'
            : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A]'
        }`}
      >
        <SunMedium className="w-3.5 h-3.5" />
        <span className="hidden lg:inline">
          {studioTheme === 'dark-gallery' ? t.toolbar.gallery : t.toolbar.showroom}
        </span>
      </button>

      {/* Exploded Assembly Toggle */}
      <button
        type="button"
        onClick={() => setExplodedView(explodedView > 0.1 ? 0 : 1)}
        title={t.toolbar.toggleExplode}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
          explodedView > 0.1
            ? 'bg-[#D9A66C]/20 text-[#D9A66C] border border-[#D9A66C]/50'
            : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A]'
        }`}
      >
        <Layers className="w-3.5 h-3.5" />
        <span className="hidden lg:inline">{t.toolbar.explode}</span>
      </button>
    </div>
  );
}
