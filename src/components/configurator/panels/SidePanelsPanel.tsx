import { Slider } from '@/src/components/ui/Slider';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { SidePanelShape } from '@/src/types/furniture';

const SIDE_SHAPE_KEYS: SidePanelShape[] = [
  'faceted',
  'angular',
  'tapered',
  'vertical',
  'open',
];

export function SidePanelsPanel() {
  const geometry = useConfiguratorStore((s) => s.config.geometry);
  const updateConfig = useConfiguratorStore((s) => s.updateConfig);
  const { t } = useTranslation();

  return (
    <div className="space-y-3.5">
      <div className="space-y-1.5">
        <span className="block text-xs text-[#A1A1AA]">
          {t.sidePanelsPanel.wingProfile}
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {SIDE_SHAPE_KEYS.map((shape) => {
            const active = geometry.sidePanelShape === shape;
            return (
              <button
                key={shape}
                type="button"
                onClick={() =>
                  updateConfig((draft) => {
                    draft.geometry.sidePanelShape = shape;
                    return draft;
                  })
                }
                className={`py-1.5 px-2 text-[11px] font-medium rounded border transition-colors ${
                  active
                    ? 'border-[#D9A66C] bg-[#D9A66C]/15 text-[#F5F5F5]'
                    : 'border-[#353A40] bg-[#1B1E21] text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                {t.sidePanelsPanel.shapes[shape]}
              </button>
            );
          })}
        </div>
      </div>

      {geometry.sidePanelShape !== 'open' && geometry.sidePanelShape !== 'vertical' && (
        <Slider
          label={t.sidePanelsPanel.wingAngle}
          value={geometry.sidePanelAngleDeg}
          min={0}
          max={25}
          step={1}
          unit={t.units.deg}
          onChange={(v) =>
            updateConfig((draft) => {
              draft.geometry.sidePanelAngleDeg = v;
              return draft;
            })
          }
        />
      )}
    </div>
  );
}
