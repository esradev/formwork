import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { useTranslation } from '@/src/i18n/useTranslation';
import { submitQuoteRequest } from '@/src/lib/export/quoteService';
import { calculateFurnitureMetrics } from '@/src/lib/geometry/polygonGenerator';
import { useConfiguratorStore } from '@/src/store/configuratorStore';

export function QuoteModal() {
  const open = useConfiguratorStore((s) => s.quoteModalOpen);
  const setOpen = useConfiguratorStore((s) => s.setQuoteModalOpen);
  const config = useConfiguratorStore((s) => s.config);
  const captureScreenshot = useConfiguratorStore((s) => s.captureScreenshot);
  const { t, format, getMaterialName } = useTranslation();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    submittedAt: string;
  } | null>(null);

  const metrics = useMemo(() => calculateFurnitureMetrics(config), [config]);

  useEffect(() => {
    if (open) {
      setPreviewUrl(captureScreenshot());
      setConfirmation(null);
      setErrorMsg(null);
    }
  }, [open, captureScreenshot]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg(t.quoteModal.validationError);
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    const refCode = `MS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const result = await submitQuoteRequest({
      submittedAt: new Date().toISOString(),
      referenceCode: refCode,
      customer: {
        fullName: fullName.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        notes: notes.trim(),
      },
      config,
      previewDataUrl: previewUrl,
    });

    setSubmitting(false);
    if (result.success) {
      setConfirmation({
        referenceCode: result.referenceCode,
        submittedAt: result.submittedAt,
      });
    }
  };

  const activeAccessories = [
    config.accessories.transactionRiser &&
      format(t.quoteModal.riserItem, { h: config.accessories.riserHeightCm }),
    config.accessories.cableGrommet && t.quoteModal.grommetItem,
    config.accessories.bagShelf && t.quoteModal.bagShelfItem,
    config.accessories.storagePedestal && t.quoteModal.pedestalItem,
    config.accessories.displayVitrine && t.accessoriesPanel.displayVitrine,
  ].filter(Boolean) as string[];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-4xl bg-[#1B1E21] border border-[#353A40] rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#353A40]">
          <div>
            <h2 className="font-display text-base font-semibold text-[#F5F5F5]">
              {t.quoteModal.title}
            </h2>
            <p className="text-xs text-[#A1A1AA]">{t.quoteModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.quoteModal.close}
            className="p-1.5 text-[#A1A1AA] hover:text-[#F5F5F5] rounded hover:bg-[#22262A]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmation ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#D9A66C]/15 border border-[#D9A66C]/50 flex items-center justify-center mx-auto text-[#D9A66C]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
                {t.quoteModal.preparedTitle}
              </h3>
              <p className="text-xs text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                {t.quoteModal.preparedTextA}{' '}
                <strong className="text-[#F5F5F5]">{config.projectName}</strong>{' '}
                {t.quoteModal.preparedTextB}{' '}
                <span className="font-mono-tabular dir-ltr text-[#D9A66C]">
                  {confirmation.referenceCode}
                </span>
                . {t.quoteModal.preparedTextC}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-5 py-2 text-xs font-semibold bg-[#D9A66C] text-[#111315] rounded hover:bg-[#E4B67F] transition-colors"
            >
              {t.quoteModal.returnBtn}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#353A40]"
          >
            {/* Start Column: Specification Summary */}
            <div className="p-5 space-y-4 bg-[#16181B]">
              <div className="rounded border border-[#353A40] bg-[#111315] overflow-hidden">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt={`${config.projectName} 3D Preview`}
                    className="w-full h-44 object-contain"
                  />
                ) : (
                  <div className="h-36 flex items-center justify-center text-xs text-[#A1A1AA]">
                    {t.quoteModal.previewCaptured}
                  </div>
                )}
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-[#353A40] pb-2">
                  <span className="font-display font-semibold text-[#F5F5F5]">
                    {config.projectName}
                  </span>
                  <span className="text-[#D9A66C]">
                    {t.categories[config.category]}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#A1A1AA]">
                    {t.quoteModal.dimensionsLabel}
                  </span>
                  <span className="font-mono-tabular dir-ltr text-[#F5F5F5]">
                    {metrics.widthCm} × {metrics.heightCm} × {metrics.depthCm}{' '}
                    {t.units.cm}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#A1A1AA]">
                    {t.quoteModal.panelConfigLabel}
                  </span>
                  <span className="font-mono-tabular text-[#F5F5F5]">
                    {metrics.frontPanelCount} {t.sidebar.facetsUnit} ·{' '}
                    {config.geometry.panelAngleDeg}° {t.quoteModal.foldWord} ·{' '}
                    {t.sidePanelsPanel.shapes[config.geometry.sidePanelShape]}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#A1A1AA]">
                    {t.quoteModal.primaryMaterial}
                  </span>
                  <span className="text-[#F5F5F5]">
                    {getMaterialName(config.materials.primaryFacade)}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#A1A1AA]">
                    {t.quoteModal.accentMaterial}
                  </span>
                  <span className="text-[#D9A66C]">
                    {getMaterialName(config.materials.accentFacade)}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#A1A1AA]">{t.quoteModal.countertop}</span>
                  <span className="text-[#F5F5F5]">
                    {getMaterialName(config.materials.countertop)} (
                    {t.countertopPanel.profiles[config.geometry.countertopProfile]})
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#A1A1AA]">{t.quoteModal.ledLighting}</span>
                  <span className="text-[#F5F5F5]">
                    {config.led.enabled
                      ? `${t.lightingPanel.positions[config.led.position]} · ${config.led.color}`
                      : t.quoteModal.disabled}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#A1A1AA]">
                    {t.quoteModal.accessoriesTrim}
                  </span>
                  <span className="text-end text-[#F5F5F5] max-w-[200px]">
                    {activeAccessories.length > 0
                      ? activeAccessories.join(' · ')
                      : t.quoteModal.standardShell}
                  </span>
                </div>
              </div>
            </div>

            {/* End Column: Customer Inquiry Form */}
            <div className="p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    {t.quoteModal.customerName}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.quoteModal.customerPlaceholder}
                    className="w-full bg-[#111315] border border-[#353A40] rounded px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#D9A66C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    {t.quoteModal.company}
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.quoteModal.companyPlaceholder}
                    className="w-full bg-[#111315] border border-[#353A40] rounded px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#D9A66C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#A1A1AA] mb-1">
                      {t.quoteModal.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.quoteModal.phonePlaceholder}
                      className="w-full bg-[#111315] border border-[#353A40] rounded px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#D9A66C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A1AA] mb-1">
                      {t.quoteModal.email}
                    </label>
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.quoteModal.emailPlaceholder}
                      className="w-full bg-[#111315] border border-[#353A40] rounded px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#D9A66C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1">
                    {t.quoteModal.notes}
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.quoteModal.notesPlaceholder}
                    className="w-full bg-[#111315] border border-[#353A40] rounded px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#D9A66C] focus:outline-none resize-none"
                  />
                </div>

                {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}
              </div>

              <div className="pt-3 border-t border-[#353A40] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F5] rounded hover:bg-[#22262A]"
                >
                  {t.quoteModal.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold bg-[#D9A66C] text-[#111315] hover:bg-[#E4B67F] disabled:opacity-50 rounded transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {submitting ? t.quoteModal.submitting : t.quoteModal.submit}
                  </span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
