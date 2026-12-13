import { useEffect, useMemo, useState } from 'react';
import { Camera, FileCode2, Printer, X } from 'lucide-react';
import { useTranslation } from '@/src/i18n/useTranslation';
import {
  downloadDataUrlPNG,
  triggerPrintableSpecSheet,
} from '@/src/lib/export/exportImage';
import { exportConfigurationJSON } from '@/src/lib/export/exportJSON';
import { calculateFurnitureMetrics } from '@/src/lib/geometry/polygonGenerator';
import { useConfiguratorStore } from '@/src/store/configuratorStore';

export function ExportModal() {
  const open = useConfiguratorStore((s) => s.exportModalOpen);
  const setOpen = useConfiguratorStore((s) => s.setExportModalOpen);
  const config = useConfiguratorStore((s) => s.config);
  const captureScreenshot = useConfiguratorStore((s) => s.captureScreenshot);
  const { t, getMaterialName } = useTranslation();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const metrics = useMemo(() => calculateFurnitureMetrics(config), [config]);

  useEffect(() => {
    if (open) {
      setPreviewUrl(captureScreenshot());
    }
  }, [open, captureScreenshot]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 print:static print:bg-white print:p-0">
      <div className="w-full max-w-2xl bg-[#1B1E21] border border-[#353A40] rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[90vh] print:border-0 print:shadow-none print:bg-white print:text-black">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#353A40] print:hidden">
          <div>
            <h2 className="font-display text-base font-semibold text-[#F5F5F5]">
              {t.exportModal.title}
            </h2>
            <p className="text-xs text-[#A1A1AA]">{t.exportModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.exportModal.close}
            className="p-1.5 text-[#A1A1AA] hover:text-[#F5F5F5] rounded hover:bg-[#22262A]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* High-Res Preview Frame */}
          <div className="rounded border border-[#353A40] bg-[#111315] overflow-hidden">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`${config.projectName} 3D Render`}
                className="w-full h-56 object-contain bg-[#121518]"
              />
            ) : (
              <div className="h-44 flex items-center justify-center text-xs text-[#A1A1AA]">
                {t.exportModal.previewUnavailable}
              </div>
            )}
          </div>

          {/* Printable Specification Summary */}
          <div className="border border-[#353A40] rounded p-4 bg-[#22262A]/40 space-y-3 print:border-gray-300 print:bg-white">
            <div className="flex items-center justify-between border-b border-[#353A40] pb-2 print:border-gray-300">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#F5F5F5] print:text-black">
                  {config.projectName}
                </h3>
                <span className="text-[11px] text-[#A1A1AA] print:text-gray-600">
                  {t.brandName} · {t.categories[config.category]} · {t.exportModal.specSubtitle}
                </span>
              </div>
              <span className="font-mono-tabular dir-ltr text-xs text-[#D9A66C] print:text-black">
                {metrics.widthCm} × {metrics.heightCm} × {metrics.depthCm} {t.units.cm}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="block text-[11px] text-[#A1A1AA] print:text-gray-600">
                  {t.exportModal.frontFacets}
                </span>
                <span className="font-mono-tabular font-medium">
                  {metrics.frontPanelCount} {t.exportModal.panelsWord} ({metrics.totalFacadeAreaM2}{' '}
                  {t.units.m2})
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#A1A1AA] print:text-gray-600">
                  {t.exportModal.primaryFinish}
                </span>
                <span className="font-medium">
                  {getMaterialName(config.materials.primaryFacade)}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#A1A1AA] print:text-gray-600">
                  {t.exportModal.accentFinish}
                </span>
                <span className="font-medium">
                  {getMaterialName(config.materials.accentFacade)}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#A1A1AA] print:text-gray-600">
                  {t.exportModal.countertop}
                </span>
                <span className="font-medium">
                  {getMaterialName(config.materials.countertop)} ({metrics.countertopThicknessCm}{' '}
                  {t.units.cm})
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#A1A1AA] print:text-gray-600">
                  {t.exportModal.ledIllumination}
                </span>
                <span className="font-medium">
                  {config.led.enabled
                    ? `${t.lightingPanel.positions[config.led.position]} (${config.led.color})`
                    : t.exportModal.none}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#A1A1AA] print:text-gray-600">
                  {t.exportModal.estWeight}
                </span>
                <span className="font-mono-tabular font-medium">
                  {metrics.estimatedWeightKg} {t.units.kg}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Export Actions */}
        <div className="px-5 py-4 border-t border-[#353A40] bg-[#16181B] flex flex-wrap items-center justify-end gap-2.5 print:hidden">
          <button
            type="button"
            onClick={() => triggerPrintableSpecSheet()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F5F5F5] bg-[#22262A] border border-[#353A40] hover:border-[#4B525A] rounded transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            {t.exportModal.printSpec}
          </button>

          <button
            type="button"
            onClick={() => exportConfigurationJSON(config)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F5F5F5] bg-[#22262A] border border-[#353A40] hover:border-[#D9A66C] rounded transition-colors"
          >
            <FileCode2 className="w-3.5 h-3.5 text-[#D9A66C]" />
            {t.exportModal.exportJson}
          </button>

          <button
            type="button"
            disabled={!previewUrl}
            onClick={() => {
              if (previewUrl) {
                downloadDataUrlPNG(previewUrl, config.projectName);
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#D9A66C] text-[#111315] hover:bg-[#E4B67F] disabled:opacity-40 rounded transition-colors"
          >
            <Camera className="w-3.5 h-3.5" />
            {t.exportModal.downloadPng}
          </button>
        </div>
      </div>
    </div>
  );
}
