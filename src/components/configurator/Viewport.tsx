import { X } from 'lucide-react';
import { FurnitureScene } from '@/src/components/three/FurnitureScene';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { Toolbar } from './Toolbar';

export function Viewport() {
  const selectedPart = useConfiguratorStore((s) => s.selectedPart);
  const setSelectedPart = useConfiguratorStore((s) => s.setSelectedPart);
  const setMobileDrawerTab = useConfiguratorStore((s) => s.setMobileDrawerTab);
  const dimensions = useConfiguratorStore((s) => s.config.dimensions);
  const unit = useConfiguratorStore((s) => s.unit);
  const { t, getPartLabel } = useTranslation();

  const fmt = (cm: number) =>
    unit === 'mm' ? `${Math.round(cm * 10)}` : `${cm}`;

  const unitLabel = unit === 'mm' ? t.units.mm : t.units.cm;

  return (
    <div className="relative w-full h-full bg-[#121518] overflow-hidden">
      {/* 3D WebGL Canvas */}
      <FurnitureScene />

      {/* Top-Start Minimal Spec Readout */}
      <div className="pointer-events-none absolute top-3 start-3 z-10 flex flex-col gap-2">
        <div className="bg-[#1B1E21]/90 border border-[#353A40] rounded px-3 py-1.5 text-[11px] font-mono-tabular text-[#A1A1AA] flex flex-wrap items-center gap-x-2">
          <span className="text-[#F5F5F5] font-medium dir-ltr">
            {fmt(dimensions.width)} × {fmt(dimensions.height)} × {fmt(dimensions.depth)} {unitLabel}
          </span>
          <span className="text-[#353A40]">|</span>
          <span>{t.viewport.orbitHint}</span>
        </div>

        {selectedPart && (
          <div className="pointer-events-auto inline-flex items-center gap-2.5 self-start bg-[#1B1E21]/95 border border-[#D9A66C]/70 rounded px-3 py-1.5 text-xs">
            <span className="text-[#D9A66C] font-medium">
              {getPartLabel(selectedPart)}
            </span>
            <button
              type="button"
              onClick={() => setMobileDrawerTab('specs')}
              className="lg:hidden text-[11px] underline text-[#F5F5F5]"
            >
              {t.viewport.edit}
            </button>
            <button
              type="button"
              onClick={() => setSelectedPart(null)}
              aria-label={t.viewport.clearSelection}
              className="text-[#A1A1AA] hover:text-[#F5F5F5]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Bottom-Center Viewport Camera & Overlay Toolbar */}
      <div className="pointer-events-none absolute bottom-16 lg:bottom-4 left-0 right-0 z-10 flex justify-center px-3">
        <Toolbar />
      </div>
    </div>
  );
}
