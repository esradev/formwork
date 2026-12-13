import { useState } from 'react';
import { ColorPicker } from '@/src/components/ui/ColorPicker';
import { MaterialSwatch } from '@/src/components/ui/MaterialSwatch';
import { NumberInput } from '@/src/components/ui/NumberInput';
import { SegmentedControl } from '@/src/components/ui/SegmentedControl';
import { Slider } from '@/src/components/ui/Slider';
import { useTranslation } from '@/src/i18n/useTranslation';
import { MATERIAL_PRESET_LIST, cloneMaterial } from '@/src/lib/materials/materialPresets';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { MaterialSpec, TexturePattern } from '@/src/types/furniture';

type TargetComponent =
  | 'primaryFacade'
  | 'accentFacade'
  | 'countertop'
  | 'sidePanels'
  | 'base'
  | 'core';

const TARGET_IDS: TargetComponent[] = [
  'primaryFacade',
  'accentFacade',
  'countertop',
  'sidePanels',
  'base',
  'core',
];

const TEXTURE_IDS: TexturePattern[] = [
  'none',
  'brushed-metal',
  'powder-coat',
  'wood-grain',
  'marble-vein',
];

export function MaterialsPanel() {
  const [target, setTarget] = useState<TargetComponent>('primaryFacade');

  const materials = useConfiguratorStore((s) => s.config.materials);
  const panelCount = useConfiguratorStore((s) => s.config.geometry.frontPanelCount);
  const selectedPart = useConfiguratorStore((s) => s.selectedPart);
  const setComponentMaterial = useConfiguratorStore((s) => s.setComponentMaterial);
  const updateConfig = useConfiguratorStore((s) => s.updateConfig);
  const setPanelOverride = useConfiguratorStore((s) => s.setPanelOverride);
  const { t, getMaterialName } = useTranslation();

  const selectedPanelIdx =
    selectedPart && selectedPart.startsWith('front-panel-')
      ? Number(selectedPart.replace('front-panel-', ''))
      : null;

  const activeMaterial: MaterialSpec =
    selectedPanelIdx !== null && materials.panelOverrides[selectedPanelIdx]?.material
      ? materials.panelOverrides[selectedPanelIdx].material!
      : materials[target];

  const applyMaterial = (next: MaterialSpec) => {
    if (selectedPanelIdx !== null && target === 'primaryFacade') {
      setPanelOverride(selectedPanelIdx, { material: cloneMaterial(next) });
    } else {
      setComponentMaterial(target, cloneMaterial(next));
    }
  };

  const patchMaterial = (patch: Partial<MaterialSpec>) => {
    applyMaterial({
      ...activeMaterial,
      id: 'custom',
      name: t.propertiesSidebar.customFinish,
      ...patch,
    });
  };

  return (
    <div className="space-y-4">
      {/* Target Part Selector */}
      <div className="space-y-1.5">
        <span className="block text-xs text-[#A1A1AA]">
          {t.materialsPanel.targetComponent}
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {TARGET_IDS.map((id) => {
            const active = target === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTarget(id)}
                className={`py-1.5 px-2 text-[11px] font-medium rounded border text-start truncate transition-colors ${
                  active
                    ? 'border-[#D9A66C] bg-[#D9A66C]/15 text-[#F5F5F5]'
                    : 'border-[#353A40] bg-[#1B1E21] text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                {t.materialsPanel.targets[id]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent Pattern controls when editing Accent Facets */}
      {target === 'accentFacade' && (
        <div className="p-2.5 bg-[#1B1E21] border border-[#353A40] rounded space-y-2.5">
          <SegmentedControl
            label={t.materialsPanel.accentDistribution}
            value={materials.accentPattern}
            options={[
              { value: 'none', label: t.materialsPanel.accentNone },
              { value: 'single-hero', label: t.materialsPanel.accentHero },
              { value: 'alternating', label: t.materialsPanel.accentAlt },
              { value: 'asymmetric-cluster', label: t.materialsPanel.accentCluster },
            ]}
            onChange={(val) =>
              updateConfig((draft) => {
                draft.materials.accentPattern = val;
                return draft;
              })
            }
          />
          {(materials.accentPattern === 'single-hero' ||
            materials.accentPattern === 'asymmetric-cluster') && (
            <NumberInput
              label={t.materialsPanel.anchorPanel}
              value={materials.accentIndex + 1}
              min={1}
              max={panelCount}
              step={1}
              onChange={(v) =>
                updateConfig((draft) => {
                  draft.materials.accentIndex = v - 1;
                  return draft;
                })
              }
            />
          )}
        </div>
      )}

      {/* Material Preset Swatches */}
      <div className="space-y-1.5">
        <span className="block text-xs text-[#A1A1AA]">
          {t.materialsPanel.materialLibrary}
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {MATERIAL_PRESET_LIST.map((preset) => (
            <MaterialSwatch
              key={preset.id}
              material={{ ...preset, name: getMaterialName(preset) }}
              active={activeMaterial.id === preset.id}
              onClick={() => applyMaterial(preset)}
            />
          ))}
        </div>
      </div>

      {/* Fine PBR Controls */}
      <div className="pt-2 border-t border-[#353A40] space-y-3">
        <ColorPicker
          label={t.materialsPanel.surfaceColor}
          value={activeMaterial.color}
          onChange={(hex) => patchMaterial({ color: hex })}
          swatches={[
            '#1D2024',
            '#E6E7E9',
            '#B8BEC4',
            '#D4A86A',
            '#7A593E',
            '#575E66',
            '#3C2B21',
            '#B8956E',
          ]}
        />

        <Slider
          label={t.materialsPanel.metallic}
          value={Math.round(activeMaterial.metalness * 100)}
          min={0}
          max={100}
          step={1}
          unit="%"
          onChange={(v) => patchMaterial({ metalness: v / 100 })}
        />

        <Slider
          label={t.materialsPanel.roughness}
          value={Math.round(activeMaterial.roughness * 100)}
          min={5}
          max={100}
          step={1}
          unit="%"
          onChange={(v) => patchMaterial({ roughness: v / 100 })}
        />

        <Slider
          label={t.materialsPanel.reflectivity}
          value={Math.round(activeMaterial.reflectivity * 100)}
          min={0}
          max={100}
          step={1}
          unit="%"
          onChange={(v) => patchMaterial({ reflectivity: v / 100 })}
        />

        <div className="space-y-1.5">
          <span className="block text-xs text-[#A1A1AA]">
            {t.materialsPanel.surfaceTexture}
          </span>
          <div className="grid grid-cols-3 gap-1">
            {TEXTURE_IDS.map((tex) => {
              const active = activeMaterial.texture === tex;
              return (
                <button
                  key={tex}
                  type="button"
                  onClick={() => patchMaterial({ texture: tex })}
                  className={`py-1.5 px-1.5 text-[11px] rounded border transition-colors truncate ${
                    active
                      ? 'border-[#D9A66C] bg-[#D9A66C]/15 text-[#F5F5F5]'
                      : 'border-[#353A40] bg-[#1B1E21] text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {t.materialsPanel.textures[tex]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
