import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Ruler,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ConfigurationSidebar } from '@/src/components/layout/ConfigurationSidebar';
import { Header } from '@/src/components/layout/Header';
import { PropertiesSidebar } from '@/src/components/layout/PropertiesSidebar';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { ExportModal } from './ExportModal';
import { QuoteModal } from './QuoteModal';
import { SavedDesignsModal } from './SavedDesignsModal';
import { Viewport } from './Viewport';

export function Configurator() {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  const mobileDrawerTab = useConfiguratorStore((s) => s.mobileDrawerTab);
  const setMobileDrawerTab = useConfiguratorStore((s) => s.setMobileDrawerTab);
  const undo = useConfiguratorStore((s) => s.undo);
  const redo = useConfiguratorStore((s) => s.redo);
  const setSelectedPart = useConfiguratorStore((s) => s.setSelectedPart);
  const { language, t, isRtl } = useTranslation();

  // Keep <html lang> and <html dir> synchronized with active language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [language, isRtl]);

  // Studio keyboard shortcuts (Undo / Redo / Deselect)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      } else if (e.key === 'Escape') {
        setSelectedPart(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo, setSelectedPart]);

  // Logical chevron direction for start/end sidebars in LTR vs RTL
  const StartCollapseIcon = isRtl
    ? leftOpen
      ? ChevronRight
      : ChevronLeft
    : leftOpen
    ? ChevronLeft
    : ChevronRight;

  const EndCollapseIcon = isRtl
    ? rightOpen
      ? ChevronLeft
      : ChevronRight
    : rightOpen
    ? ChevronRight
    : ChevronLeft;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="h-screen w-screen flex flex-col bg-[#111315] text-[#F5F5F5] overflow-hidden print:h-auto print:overflow-visible"
    >
      <div className="print:hidden">
        <Header />
      </div>

      {/* Main 3-Section Studio Workspace */}
      <main className="flex-1 flex min-h-0 relative overflow-hidden print:hidden">
        {/* Desktop / Tablet Start Sidebar (Left in LTR, Right in RTL) */}
        <aside
          className={`hidden lg:flex flex-col border-e border-[#353A40] bg-[#1B1E21] transition-[width] duration-200 shrink-0 ${
            leftOpen ? 'w-[336px]' : 'w-0 overflow-hidden border-e-0'
          }`}
        >
          <ConfigurationSidebar />
        </aside>

        {/* Start Drawer Collapse Button */}
        <button
          type="button"
          onClick={() => setLeftOpen(!leftOpen)}
          title={leftOpen ? t.workspace.collapseConfig : t.workspace.expandConfig}
          aria-label={
            leftOpen ? t.workspace.collapseConfig : t.workspace.expandConfig
          }
          className="hidden lg:flex items-center justify-center absolute top-1/2 -translate-y-1/2 z-20 w-5 h-12 bg-[#22262A] border border-[#353A40] text-[#A1A1AA] hover:text-[#F5F5F5] rounded-e transition-all"
          style={{ insetInlineStart: leftOpen ? '336px' : '0px' }}
        >
          <StartCollapseIcon className="w-3.5 h-3.5" />
        </button>

        {/* Center 3D Viewport */}
        <section className="flex-1 min-w-0 h-full relative">
          <Viewport />
        </section>

        {/* End Drawer Collapse Button */}
        <button
          type="button"
          onClick={() => setRightOpen(!rightOpen)}
          title={rightOpen ? t.workspace.collapseProps : t.workspace.expandProps}
          aria-label={
            rightOpen ? t.workspace.collapseProps : t.workspace.expandProps
          }
          className="hidden lg:flex items-center justify-center absolute top-1/2 -translate-y-1/2 z-20 w-5 h-12 bg-[#22262A] border border-[#353A40] text-[#A1A1AA] hover:text-[#F5F5F5] rounded-s transition-all"
          style={{ insetInlineEnd: rightOpen ? '304px' : '0px' }}
        >
          <EndCollapseIcon className="w-3.5 h-3.5" />
        </button>

        {/* Desktop / Tablet End Sidebar (Right in LTR, Left in RTL) */}
        <aside
          className={`hidden lg:flex flex-col border-s border-[#353A40] bg-[#1B1E21] transition-[width] duration-200 shrink-0 ${
            rightOpen ? 'w-[304px]' : 'w-0 overflow-hidden border-s-0'
          }`}
        >
          <PropertiesSidebar />
        </aside>

        {/* Mobile / Tablet Bottom Navigation Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-12 bg-[#1B1E21] border-t border-[#353A40] grid grid-cols-2 divide-x rtl:divide-x-reverse divide-[#353A40]">
          <button
            type="button"
            onClick={() =>
              setMobileDrawerTab(
                mobileDrawerTab === 'configure' ? 'none' : 'configure'
              )
            }
            className={`flex items-center justify-center gap-2 text-xs font-semibold transition-colors ${
              mobileDrawerTab === 'configure'
                ? 'bg-[#D9A66C] text-[#111315]'
                : 'text-[#F5F5F5]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{t.workspace.configureTab}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setMobileDrawerTab(mobileDrawerTab === 'specs' ? 'none' : 'specs')
            }
            className={`flex items-center justify-center gap-2 text-xs font-semibold transition-colors ${
              mobileDrawerTab === 'specs'
                ? 'bg-[#D9A66C] text-[#111315]'
                : 'text-[#F5F5F5]'
            }`}
          >
            <Ruler className="w-4 h-4" />
            <span>{t.workspace.specsTab}</span>
          </button>
        </div>

        {/* Mobile / Tablet Slide-Up Drawer */}
        {mobileDrawerTab !== 'none' && (
          <div className="lg:hidden fixed inset-x-0 bottom-12 top-14 z-25 bg-[#1B1E21] border-t border-[#353A40] flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#353A40] bg-[#22262A]">
              <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                {mobileDrawerTab === 'configure'
                  ? t.workspace.configControlsDrawer
                  : t.workspace.propsDimsDrawer}
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerTab('none')}
                aria-label={t.workspace.closeDrawer}
                className="p-1 text-[#A1A1AA] hover:text-[#F5F5F5]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              {mobileDrawerTab === 'configure' ? (
                <ConfigurationSidebar />
              ) : (
                <PropertiesSidebar />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <SavedDesignsModal />
      <ExportModal />
      <QuoteModal />
    </div>
  );
}
