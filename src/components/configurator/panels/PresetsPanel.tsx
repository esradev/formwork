import { useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { PresetThumbnail } from '@/src/components/configurator/PresetThumbnail';
import { FURNITURE_PRESETS } from '@/src/data/presets';
import { useTranslation } from '@/src/i18n/useTranslation';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { PresetCategoryFilter } from '@/src/types/furniture';

const FILTER_TABS: PresetCategoryFilter[] = [
  'All',
  'Reception',
  'Retail',
  'Desk',
  'Table',
];

export function PresetsPanel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<PresetCategoryFilter>('All');

  const currentPresetId = useConfiguratorStore((s) => s.config.presetId);
  const unit = useConfiguratorStore((s) => s.unit);
  const applyPreset = useConfiguratorStore((s) => s.applyPreset);
  const { t, format, getPresetCopy } = useTranslation();

  const categoryLabels: Record<PresetCategoryFilter, string> = {
    All: t.presetsPanel.all,
    Reception: t.presetsPanel.reception,
    Retail: t.presetsPanel.retail,
    Desk: t.presetsPanel.desk,
    Table: t.presetsPanel.table,
  };

  const filteredPresets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FURNITURE_PRESETS.filter((preset) => {
      const matchesCategory =
        activeCategory === 'All' || preset.categoryGroup === activeCategory;
      const localized = getPresetCopy(preset.id, preset.name, preset.subtitle);
      const matchesSearch =
        !q ||
        preset.name.toLowerCase().includes(q) ||
        preset.subtitle.toLowerCase().includes(q) ||
        localized.name.toLowerCase().includes(q) ||
        localized.subtitle.toLowerCase().includes(q) ||
        preset.code.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory, getPresetCopy]);

  const formatDims = (wCm: number, hCm: number, dCm: number) => {
    if (unit === 'mm') {
      return `${wCm * 10}×${hCm * 10}×${dCm * 10} ${t.units.mm}`;
    }
    return `${wCm}×${hCm}×${dCm} ${t.units.cm}`;
  };

  return (
    <div className="space-y-3">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-[#A1A1AA] absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.presetsPanel.searchPlaceholder}
          className="w-full bg-[#111315] border border-[#353A40] rounded ps-8 pe-7 py-1.5 text-xs text-[#F5F5F5] placeholder:text-[#717782] focus:border-[#D9A66C] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label={t.presetsPanel.clearSearch}
            className="absolute end-2 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#F5F5F5]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="grid grid-cols-5 gap-1 p-1 bg-[#111315] border border-[#353A40] rounded">
        {FILTER_TABS.map((tab) => {
          const active = activeCategory === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveCategory(tab)}
              className={`py-1.5 px-1 text-[10px] font-medium rounded-sm transition-colors whitespace-nowrap truncate ${
                active
                  ? 'bg-[#D9A66C] text-[#111315] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              {categoryLabels[tab]}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-[11px] text-[#A1A1AA]">
        <span>
          {format(t.presetsPanel.showingCount, {
            shown: filteredPresets.length,
            total: FURNITURE_PRESETS.length,
          })}
        </span>
        <span>{t.presetsPanel.clickToLoad}</span>
      </div>

      {/* Scrollable Preset Grid */}
      <div className="grid grid-cols-1 gap-2 max-h-[380px] overflow-y-auto pe-1">
        {filteredPresets.length === 0 ? (
          <div className="py-6 text-center text-xs text-[#A1A1AA] border border-dashed border-[#353A40] rounded">
            {format(t.presetsPanel.noMatches, { query: searchQuery })}
          </div>
        ) : (
          filteredPresets.map((preset) => {
            const active = currentPresetId === preset.id;
            const { width, height, depth } = preset.config.dimensions;
            const localized = getPresetCopy(preset.id, preset.name, preset.subtitle);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`group w-full text-start p-2.5 rounded border transition-colors ${
                  active
                    ? 'border-[#D9A66C] bg-[#D9A66C]/12'
                    : 'border-[#353A40] bg-[#16191D] hover:border-[#525860] hover:bg-[#1E2227]'
                }`}
              >
                <PresetThumbnail config={preset.config} />

                <div className="mt-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-tabular text-[10px] text-[#D9A66C]">
                        {preset.code}
                      </span>
                      <span className="text-xs font-semibold text-[#F5F5F5] truncate">
                        {localized.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-[#A1A1AA] mt-0.5">
                      <span>{categoryLabels[preset.categoryGroup]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular dir-ltr">
                        {formatDims(width, height, depth)}
                      </span>
                    </div>
                  </div>

                  {active ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#D9A66C] shrink-0">
                      <Check className="w-3 h-3" />
                      {t.presetsPanel.active}
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-[#A1A1AA] group-hover:text-[#F5F5F5] shrink-0">
                      {t.presetsPanel.select}
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-[#A1A1AA] mt-1 line-clamp-2 leading-snug">
                  {localized.subtitle}
                </p>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
