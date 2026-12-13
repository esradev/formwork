import { ChangeEvent, useState } from 'react';
import { Copy, FolderOpen, Plus, Trash2, Upload, X } from 'lucide-react';
import { useTranslation } from '@/src/i18n/useTranslation';
import { parseImportedJSON } from '@/src/lib/export/exportJSON';
import { useConfiguratorStore } from '@/src/store/configuratorStore';

export function SavedDesignsModal() {
  const open = useConfiguratorStore((s) => s.savedModalOpen);
  const setOpen = useConfiguratorStore((s) => s.setSavedModalOpen);
  const projectName = useConfiguratorStore((s) => s.config.projectName);
  const savedDesigns = useConfiguratorStore((s) => s.savedDesigns);

  const saveCurrentDesign = useConfiguratorStore((s) => s.saveCurrentDesign);
  const loadSavedDesign = useConfiguratorStore((s) => s.loadSavedDesign);
  const duplicateDesign = useConfiguratorStore((s) => s.duplicateDesign);
  const deleteSavedDesign = useConfiguratorStore((s) => s.deleteSavedDesign);
  const loadConfig = useConfiguratorStore((s) => s.loadConfig);

  const { language, t, format } = useTranslation();

  const [nameInput, setNameInput] = useState(projectName);
  const [importError, setImportError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  if (!open) return null;

  const handleSave = () => {
    const entry = saveCurrentDesign(nameInput || projectName);
    setSavedNotice(format(t.savedModal.savedToast, { name: entry.name }));
    setTimeout(() => setSavedNotice(null), 2500);
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    const text = await file.text();
    const parsed = parseImportedJSON(text);
    if (!parsed) {
      setImportError(t.savedModal.invalidJson);
      return;
    }
    loadConfig(parsed);
    setOpen(false);
  };

  const dateLocale =
    language === 'fa' ? 'fa-IR' : language === 'ar' ? 'ar-AE' : 'en-US';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-xl bg-[#1B1E21] border border-[#353A40] rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#353A40]">
          <div>
            <h2 className="font-display text-base font-semibold text-[#F5F5F5]">
              {t.savedModal.title}
            </h2>
            <p className="text-xs text-[#A1A1AA]">{t.savedModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.savedModal.close}
            className="p-1.5 text-[#A1A1AA] hover:text-[#F5F5F5] rounded hover:bg-[#22262A]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Save Current Configuration */}
        <div className="p-5 border-b border-[#353A40] bg-[#22262A]/50 space-y-2.5">
          <label className="block text-xs font-medium text-[#A1A1AA]">
            {t.savedModal.saveAs}
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={t.savedModal.projectNamePlaceholder}
              className="flex-1 bg-[#111315] border border-[#353A40] rounded px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#D9A66C] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#D9A66C] text-[#111315] rounded hover:bg-[#E4B67F] transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              {t.savedModal.saveBtn}
            </button>
          </div>
          {savedNotice && <p className="text-xs text-[#D9A66C]">{savedNotice}</p>}
        </div>

        {/* Saved Designs List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-2">
          {savedDesigns.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#A1A1AA] border border-dashed border-[#353A40] rounded">
              {t.savedModal.emptyState}
            </div>
          ) : (
            savedDesigns.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3 rounded border border-[#353A40] bg-[#111315]/70 hover:border-[#4B525A] transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-[#F5F5F5] truncate">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] text-[#A1A1AA] mt-0.5 font-mono-tabular">
                    <span className="dir-ltr">
                      {item.config.dimensions.width}×{item.config.dimensions.height}×
                      {item.config.dimensions.depth} {t.units.cm}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {item.config.geometry.frontPanelCount} {t.savedModal.facetsLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{new Date(item.updatedAt).toLocaleDateString(dateLocale)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => loadSavedDesign(item.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium bg-[#22262A] text-[#F5F5F5] border border-[#353A40] hover:border-[#D9A66C] rounded transition-colors"
                  >
                    <FolderOpen className="w-3 h-3 text-[#D9A66C]" />
                    {t.savedModal.load}
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateDesign(item.id)}
                    title={t.savedModal.duplicate}
                    aria-label={t.savedModal.duplicate}
                    className="p-1.5 text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#353A40] rounded hover:bg-[#22262A]"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteSavedDesign(item.id)}
                    title={t.savedModal.delete}
                    aria-label={t.savedModal.delete}
                    className="p-1.5 text-[#A1A1AA] hover:text-red-400 border border-[#353A40] rounded hover:bg-[#22262A]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer JSON Import */}
        <div className="px-5 py-3.5 border-t border-[#353A40] flex items-center justify-between gap-3 bg-[#16181B]">
          <div>
            {importError && (
              <span className="text-xs text-red-400">{importError}</span>
            )}
          </div>
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5F5F5] bg-[#22262A] border border-[#353A40] hover:border-[#D9A66C] rounded cursor-pointer transition-colors">
            <Upload className="w-3.5 h-3.5 text-[#D9A66C]" />
            <span>{t.savedModal.importJson}</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
