import { AccessoriesPanel } from '@/src/components/configurator/panels/AccessoriesPanel';
import { CountertopPanel } from '@/src/components/configurator/panels/CountertopPanel';
import { DimensionsPanel } from '@/src/components/configurator/panels/DimensionsPanel';
import { FinishingPanel } from '@/src/components/configurator/panels/FinishingPanel';
import { FrontPanelsPanel } from '@/src/components/configurator/panels/FrontPanelsPanel';
import { GeometryPanel } from '@/src/components/configurator/panels/GeometryPanel';
import { LightingPanel } from '@/src/components/configurator/panels/LightingPanel';
import { MaterialsPanel } from '@/src/components/configurator/panels/MaterialsPanel';
import { PresetsPanel } from '@/src/components/configurator/panels/PresetsPanel';
import { SidePanelsPanel } from '@/src/components/configurator/panels/SidePanelsPanel';
import { AccordionSection } from '@/src/components/ui/AccordionSection';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';

export function ConfigurationSidebar() {
  const config = useConfiguratorStore((s) => s.config);
  const openSections = useConfiguratorStore((s) => s.openSections);
  const toggleSection = useConfiguratorStore((s) => s.toggleSection);
  const { t, getMaterialName } = useTranslation();

  return (
    <div className="h-full overflow-y-auto bg-[#1B1E21] text-[#F5F5F5] select-none">
      <div className="px-4 py-3 border-b border-[#353A40] flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#A1A1AA]">
          {t.sidebar.configuration}
        </span>
        <span className="text-[11px] font-mono-tabular text-[#D9A66C]">
          {config.geometry.frontPanelCount} {t.sidebar.facetsUnit}
        </span>
      </div>

      <AccordionSection
        title={t.sidebar.secPresets}
        isOpen={openSections.presets}
        onToggle={() => toggleSection('presets')}
        summary={t.categories[config.category]}
      >
        <PresetsPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secDimensions}
        isOpen={openSections.dimensions}
        onToggle={() => toggleSection('dimensions')}
        summary={`${config.dimensions.width}×${config.dimensions.height}×${config.dimensions.depth}`}
      >
        <DimensionsPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secGeometry}
        isOpen={openSections.geometry}
        onToggle={() => toggleSection('geometry')}
        summary={`${config.geometry.asymmetry}% ${t.sidebar.asymShort}`}
      >
        <GeometryPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secFrontPanels}
        isOpen={openSections['front-panels']}
        onToggle={() => toggleSection('front-panels')}
        summary={`${config.geometry.frontPanelCount} ${t.sidebar.panelsUnit}`}
      >
        <FrontPanelsPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secSidePanels}
        isOpen={openSections['side-panels']}
        onToggle={() => toggleSection('side-panels')}
        summary={t.sidePanelsPanel.shapes[config.geometry.sidePanelShape]}
      >
        <SidePanelsPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secCountertop}
        isOpen={openSections.countertop}
        onToggle={() => toggleSection('countertop')}
        summary={`${config.dimensions.countertopThickness} ${t.units.cm}`}
      >
        <CountertopPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secMaterials}
        isOpen={openSections.materials}
        onToggle={() => toggleSection('materials')}
        summary={getMaterialName(config.materials.primaryFacade)}
      >
        <MaterialsPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secLighting}
        isOpen={openSections.lighting}
        onToggle={() => toggleSection('lighting')}
        summary={config.led.enabled ? t.sidebar.on : t.sidebar.off}
      >
        <LightingPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secAccessories}
        isOpen={openSections.accessories}
        onToggle={() => toggleSection('accessories')}
      >
        <AccessoriesPanel />
      </AccordionSection>

      <AccordionSection
        title={t.sidebar.secFinishing}
        isOpen={openSections.finishing}
        onToggle={() => toggleSection('finishing')}
        summary={`${config.finishing.panelGapMm} ${t.units.mm} ${t.sidebar.gapUnit}`}
      >
        <FinishingPanel />
      </AccordionSection>
    </div>
  );
}
