import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  Download,
  FileText,
  Globe,
  Redo2,
  RotateCcw,
  Undo2,
} from 'lucide-react';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { AppLanguage } from '@/src/types/configurator';

const LANGUAGES: Array<{
  code: AppLanguage;
  short: string;
  label: string;
  dir: 'LTR' | 'RTL';
}> = [
  { code: 'en', short: 'EN', label: 'English', dir: 'LTR' },
  { code: 'fa', short: 'فارسی', label: 'فارسی', dir: 'RTL' },
  { code: 'ar', short: 'العربية', label: 'العربية', dir: 'RTL' },
];

export function Header() {
  const projectName = useConfiguratorStore((s) => s.config.projectName);
  const pastLen = useConfiguratorStore((s) => s.past.length);
  const futureLen = useConfiguratorStore((s) => s.future.length);
  const savedCount = useConfiguratorStore((s) => s.savedDesigns.length);

  const setProjectName = useConfiguratorStore((s) => s.setProjectName);
  const undo = useConfiguratorStore((s) => s.undo);
  const redo = useConfiguratorStore((s) => s.redo);
  const resetDesign = useConfiguratorStore((s) => s.resetDesign);
  const setSavedModalOpen = useConfiguratorStore((s) => s.setSavedModalOpen);
  const setExportModalOpen = useConfiguratorStore((s) => s.setExportModalOpen);
  const setQuoteModalOpen = useConfiguratorStore((s) => s.setQuoteModalOpen);

  const { language, setLanguage, t } = useTranslation();

  const [editingName, setEditingName] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, [langMenuOpen]);

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  return (
    <header className="h-14 shrink-0 bg-[#1B1E21] border-b border-[#353A40] px-3 sm:px-5 flex items-center justify-between gap-3 z-30">
      {/* Zone 1: Brand Wordmark + Project Name */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#D9A66C]"
          >
            <polygon
              points="3,17 9,5 15,14 21,6 21,19 3,19"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="miter"
              fill="currentColor"
              fillOpacity="0.14"
            />
          </svg>
          <span className="font-display text-base font-bold tracking-[0.06em] text-[#F5F5F5]">
            {t.brandName}
          </span>
        </div>

        <span className="hidden sm:block h-4 w-px bg-[#353A40] shrink-0" />

        {editingName ? (
          <input
            type="text"
            autoFocus
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === 'Escape') {
                setEditingName(false);
              }
            }}
            className="hidden sm:block bg-[#111315] border border-[#D9A66C] rounded px-2.5 py-1 text-xs font-medium text-[#F5F5F5] focus:outline-none w-48"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEditingName(true)}
            title={t.header.renameProjectHint}
            className="hidden sm:block text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F5] truncate max-w-[190px] text-start px-2 py-1 rounded hover:bg-[#22262A] transition-colors"
          >
            {projectName}
          </button>
        )}
      </div>

      {/* Zone 2: Studio History, Language Switcher & Utility Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Language Switcher */}
        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangMenuOpen((v) => !v)}
            aria-label={t.header.language}
            aria-expanded={langMenuOpen}
            title={t.header.language}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#F5F5F5] border border-[#353A40] bg-[#111315] hover:border-[#D9A66C]/60 rounded transition-colors whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#D9A66C]" />
            <span>{currentLang.short}</span>
            <ChevronDown className="w-3 h-3 text-[#A1A1AA]" />
          </button>

          {langMenuOpen && (
            <div className="absolute end-0 mt-1.5 w-40 bg-[#1B1E21] border border-[#353A40] rounded shadow-xl py-1 z-50">
              {LANGUAGES.map((item) => {
                const active = item.code === language;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLanguage(item.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-xs text-start transition-colors ${
                      active
                        ? 'bg-[#D9A66C]/15 text-[#F5F5F5] font-semibold'
                        : 'text-[#A1A1AA] hover:bg-[#22262A] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {active ? (
                        <Check className="w-3.5 h-3.5 text-[#D9A66C]" />
                      ) : (
                        <span className="w-3.5" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono-tabular text-[10px] text-[#A1A1AA]">
                      {item.dir}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center border border-[#353A40] rounded bg-[#111315] p-0.5">
          <button
            type="button"
            onClick={undo}
            disabled={pastLen === 0}
            title={t.header.undo}
            aria-label={t.header.undo}
            className="p-1.5 rounded-sm text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A] disabled:opacity-30 transition-colors"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={futureLen === 0}
            title={t.header.redo}
            aria-label={t.header.redo}
            className="p-1.5 rounded-sm text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#22262A] disabled:opacity-30 transition-colors"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={resetDesign}
          title={t.header.resetTitle}
          className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#353A40] bg-[#22262A] hover:border-[#4B525A] rounded transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.header.reset}</span>
        </button>

        <button
          type="button"
          onClick={() => setSavedModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#F5F5F5] border border-[#353A40] bg-[#22262A] hover:border-[#D9A66C]/60 rounded transition-colors whitespace-nowrap shrink-0"
        >
          <Bookmark className="w-3.5 h-3.5 text-[#D9A66C]" />
          <span className="hidden sm:inline">
            {t.header.saved}
            {savedCount > 0 ? ` (${savedCount})` : ''}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setExportModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#F5F5F5] border border-[#353A40] bg-[#22262A] hover:border-[#D9A66C]/60 rounded transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.header.export}</span>
        </button>

        {/* Zone 3: Primary CTA */}
        <button
          type="button"
          onClick={() => setQuoteModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#D9A66C] text-[#111315] hover:bg-[#E4B67F] rounded transition-colors whitespace-nowrap shrink-0"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{t.header.requestQuote}</span>
        </button>
      </div>
    </header>
  );
}
