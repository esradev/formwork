import { useMemo } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { ColorPicker } from '@/src/components/ui/ColorPicker';
import { MaterialSwatch } from '@/src/components/ui/MaterialSwatch';
import { SegmentedControl } from '@/src/components/ui/SegmentedControl';
import { Slider } from '@/src/components/ui/Slider';
import { useTranslation } from '@/src/i18n/useTranslation';
import {
  calculateFurnitureMetrics,
  resolvePanelMaterial,
} from '@/src/lib/geometry/polygonGenerator';
import { MATERIAL_PRESET_LIST, cloneMaterial } from '@/src/lib/materials/materialPresets';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { MaterialSpec } from '@/src/types/furniture';

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5 border-b border-[#353A40]/60 last:border-b-0 text-xs">
      <span className="text-[#A1A1AA]">{label}</span>
      <span className="font-mono-tabular dir-ltr text-[#F5F5F5]">{value}</span>
    </div>
  );
}

export function PropertiesSidebar() {
  const config = useConfiguratorStore((s) => s.config);
  const unit = useConfiguratorStore((s) => s.unit);
  const selectedPart = useConfiguratorStore((s) => s.selectedPart);
  const setUnit = useConfiguratorStore((s) => s.setUnit);
  const setSelectedPart = useConfiguratorStore((s) => s.setSelectedPart);
  const setPanelOverride = useConfiguratorStore((s) => s.setPanelOverride);
  const clearPanelOverride = useConfiguratorStore((s) => s.clearPanelOverride);
  const setComponentMaterial = useConfiguratorStore((s) => s.setComponentMaterial);
  const { t, getMaterialName, getPartLabel } = useTranslation();

  const metrics = useMemo(() => calculateFurnitureMetrics(config), [config]);

  const fmt = (cm: number) =>
    unit === 'mm'
      ? `${Math.round(cm * 10)} ${t.units.mm}`
      : `${cm} ${t.units.cm}`;

  const selectedPanelIndex =
    selectedPart && selectedPart.startsWith('front-panel-')
      ? Number(selectedPart.replace('front-panel-', ''))
      : null;

  const getSelectedPartInfo = (): {
    title: string;
    material: MaterialSpec;
    onApplyMaterial: (mat: MaterialSpec) => void;
  } | null => {
    if (!selectedPart) return null;

    if (selectedPanelIndex !== null) {
      return {
        title: getPartLabel(selectedPart),
        material: resolvePanelMaterial(selectedPanelIndex, config),
        onApplyMaterial: (mat) =>
          setPanelOverride(selectedPanelIndex, { material: cloneMaterial(mat) }),
      };
    }

    if (selectedPart === 'countertop') {
      return {
        title: getPartLabel('countertop'),
        material: config.materials.countertop,
        onApplyMaterial: (mat) => setComponentMaterial('countertop', cloneMaterial(mat)),
      };
    }

    if (selectedPart === 'side-left' || selectedPart === 'side-right') {
      return {
        title: getPartLabel(selectedPart),
        material: config.materials.sidePanels,
        onApplyMaterial: (mat) => setComponentMaterial('sidePanels', cloneMaterial(mat)),
      };
    }

    if (selectedPart === 'base') {
      return {
        title: getPartLabel('base'),
        material: config.materials.base,
        onApplyMaterial: (mat) => setComponentMaterial('base', cloneMaterial(mat)),
      };
    }

    if (selectedPart === 'core') {
      return {
        title: getPartLabel('core'),
        material: config.materials.core,
        onApplyMaterial: (mat) => setComponentMaterial('core', cloneMaterial(mat)),
      };
    }

    return null;
  };

  const selectedInfo = getSelectedPartInfo();
  const panelOverride =
    selectedPanelIndex !== null
      ? config.materials.panelOverrides[selectedPanelIndex]
      : undefined;

  return (
    <div className="h-full overflow-y-auto bg-[#1B1E21] text-[#F5F5F5] select-none">
      {/* Header + Unit Toggle */}
      <div className="px-4 py-3 border-b border-[#353A40] flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#A1A1AA]">
          {t.propertiesSidebar.title}
        </span>
        <div className="w-28">
          <SegmentedControl
            value={unit}
            options={[
              { value: 'cm', label: t.units.cm },
              { value: 'mm', label: t.units.mm },
            ]}
            onChange={setUnit}
          />
        </div>
      </div>

      {/* Contextual Selected Part Inspector */}
      {selectedInfo ? (
        <div className="p-4 border-b border-[#353A40] bg-[#22262A]/60 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#D9A66C] font-semibold">
                {t.propertiesSidebar.selectedComponent}
              </span>
              <h3 className="font-display text-sm font-semibold text-[#F5F5F5]">
                {selectedInfo.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPart(null)}
              aria-label={t.propertiesSidebar.clearSelection}
              className="p-1 text-[#A1A1AA] hover:text-[#F5F5F5] rounded hover:bg-[#353A40]/50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {selectedPanelIndex !== null && (
            <div className="space-y-3 pt-1 border-t border-[#353A40]">
              <Slider
                label={t.propertiesSidebar.panelZOffset}
                value={panelOverride?.depthOffsetCm ?? 0}
                min={-8}
                max={12}
                step={0.5}
                unit={t.units.cm}
                onChange={(v) =>
                  setPanelOverride(selectedPanelIndex, { depthOffsetCm: v })
                }
              />
              <Slider
                label={t.propertiesSidebar.panelPitchTilt}
                value={panelOverride?.angleOffsetDeg ?? 0}
                min={-15}
                max={15}
                step={1}
                unit={t.units.deg}
                onChange={(v) =>
                  setPanelOverride(selectedPanelIndex, { angleOffsetDeg: v })
                }
              />
              {panelOverride && (
                <button
                  type="button"
                  onClick={() => clearPanelOverride(selectedPanelIndex)}
                  className="inline-flex items-center gap-1.5 text-[11px] text-[#D9A66C] hover:underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  {t.propertiesSidebar.resetPanelOverride}
                </button>
              )}
            </div>
          )}

          <div className="space-y-2 pt-1 border-t border-[#353A40]">
            <span className="block text-xs text-[#A1A1AA]">
              {t.propertiesSidebar.assignSurfaceMaterial}
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {MATERIAL_PRESET_LIST.map((mat) => (
                <MaterialSwatch
                  key={mat.id}
                  material={{ ...mat, name: getMaterialName(mat) }}
                  active={selectedInfo.material.id === mat.id}
                  onClick={() => selectedInfo.onApplyMaterial(mat)}
                />
              ))}
            </div>
            <ColorPicker
              label={t.propertiesSidebar.customTint}
              value={selectedInfo.material.color}
              onChange={(hex) =>
                selectedInfo.onApplyMaterial({
                  ...selectedInfo.material,
                  id: 'custom',
                  name: t.propertiesSidebar.customFinish,
                  color: hex,
                })
              }
            />
          </div>
        </div>
      ) : (
        <div className="px-4 py-3 border-b border-[#353A40] bg-[#16181B]">
          <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
            {t.propertiesSidebar.emptySelectionHint}
          </p>
        </div>
      )}

      {/* Live Overall Measurements */}
      <div className="p-4 border-b border-[#353A40] space-y-2">
        <h4 className="font-display text-xs font-semibold tracking-wide text-[#F5F5F5]">
          {t.propertiesSidebar.overallEnvelope}
        </h4>
        <div>
          <SpecRow label={t.propertiesSidebar.width} value={fmt(metrics.widthCm)} />
          <SpecRow label={t.propertiesSidebar.height} value={fmt(metrics.heightCm)} />
          <SpecRow label={t.propertiesSidebar.depth} value={fmt(metrics.depthCm)} />
          <SpecRow
            label={t.propertiesSidebar.facadeClearHeight}
            value={fmt(metrics.facadeHeightCm)}
          />
          <SpecRow
            label={t.propertiesSidebar.estWeight}
            value={`${metrics.estimatedWeightKg} ${t.units.kg}`}
          />
        </div>
      </div>

      {/* Sub-Assembly Dimensions */}
      <div className="p-4 border-b border-[#353A40] space-y-2">
        <h4 className="font-display text-xs font-semibold tracking-wide text-[#F5F5F5]">
          {t.propertiesSidebar.countertopAndBase}
        </h4>
        <div>
          <SpecRow
            label={t.propertiesSidebar.countertopSpan}
            value={`${fmt(metrics.countertopWidthCm)} × ${fmt(metrics.countertopDepthCm)}`}
          />
          <SpecRow
            label={t.propertiesSidebar.slabThickness}
            value={fmt(metrics.countertopThicknessCm)}
          />
          <SpecRow
            label={t.propertiesSidebar.basePlinth}
            value={`${fmt(metrics.baseWidthCm)} × ${fmt(metrics.baseDepthCm)}`}
          />
          <SpecRow
            label={t.propertiesSidebar.plinthHeight}
            value={fmt(metrics.baseHeightCm)}
          />
          <SpecRow
            label={t.propertiesSidebar.totalFacetArea}
            value={`${metrics.totalFacadeAreaM2} ${t.units.m2}`}
          />
        </div>
      </div>

      {/* Material Schedule */}
      <div className="p-4 border-b border-[#353A40] space-y-2">
        <h4 className="font-display text-xs font-semibold tracking-wide text-[#F5F5F5]">
          {t.propertiesSidebar.materialSchedule}
        </h4>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">{t.propertiesSidebar.primary}</span>
            <span className="text-[#F5F5F5] truncate max-w-[165px]">
              {getMaterialName(config.materials.primaryFacade)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">{t.propertiesSidebar.accent}</span>
            <span className="text-[#D9A66C] truncate max-w-[165px]">
              {getMaterialName(config.materials.accentFacade)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">{t.propertiesSidebar.countertop}</span>
            <span className="text-[#F5F5F5] truncate max-w-[165px]">
              {getMaterialName(config.materials.countertop)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">{t.propertiesSidebar.ledStrip}</span>
            <span className="font-mono-tabular text-[#F5F5F5]">
              {config.led.enabled
                ? t.lightingPanel.positions[config.led.position]
                : t.propertiesSidebar.disabled}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Panel Dimensions Schedule */}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="font-display text-xs font-semibold tracking-wide text-[#F5F5F5]">
            {t.propertiesSidebar.panelSchedule}
          </h4>
          <span className="text-[11px] font-mono-tabular text-[#A1A1AA]">
            {metrics.frontPanelCount} {t.propertiesSidebar.pcs}
          </span>
        </div>

        <div className="space-y-1">
          {metrics.panelDetails.map((p) => {
            const id: `front-panel-${number}` = `front-panel-${p.index}`;
            const active = selectedPart === id;
            const mat = resolvePanelMaterial(p.index, config);
            return (
              <button
                key={p.index}
                type="button"
                onClick={() => setSelectedPart(active ? null : id)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded border text-start transition-colors ${
                  active
                    ? 'border-[#D9A66C] bg-[#D9A66C]/15'
                    : 'border-[#353A40]/70 bg-[#22262A]/40 hover:border-[#525860]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#F5F5F5]">
                      {p.name}
                    </span>
                    {p.isAccent && (
                      <span className="text-[10px] text-[#D9A66C]">
                        {t.propertiesSidebar.accentBadge}
                      </span>
                    )}
                  </div>
                  <span className="block text-[10px] text-[#A1A1AA] truncate">
                    {getMaterialName(mat)}
                  </span>
                </div>
                <div className="text-end shrink-0">
                  <span className="block font-mono-tabular dir-ltr text-[11px] text-[#F5F5F5]">
                    {fmt(p.widthCm)} × {fmt(p.heightCm)}
                  </span>
                  <span className="block font-mono-tabular text-[10px] text-[#A1A1AA]">
                    {p.areaM2} {t.units.m2}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
