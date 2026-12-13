import { create } from 'zustand';
import { FURNITURE_PRESETS, cloneConfig } from '@/src/data/presets';
import {
  AppLanguage,
  CameraPreset,
  DimensionUnit,
  ProjectionMode,
  SavedDesign,
  SelectedPart,
  SidebarSectionId,
  StudioTheme,
} from '@/src/types/configurator';
import {
  FurnitureConfig,
  MaterialSpec,
  PanelOverride,
} from '@/src/types/furniture';

const STORAGE_KEY = 'formwork_saved_designs_v1';
const LANG_STORAGE_KEY = 'metal_sign_language_v1';
const MAX_HISTORY = 40;

function applyDocumentDirection(lang: AppLanguage): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' || lang === 'ar' ? 'rtl' : 'ltr';
}

function loadInitialLanguage(): AppLanguage {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'en' || raw === 'fa' || raw === 'ar') {
      applyDocumentDirection(raw);
      return raw;
    }
  } catch {
    // Ignore storage access errors
  }
  applyDocumentDirection('en');
  return 'en';
}

function loadInitialSavedDesigns(): SavedDesign[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistDesigns(designs: SavedDesign[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(designs));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

interface ConfiguratorState {
  config: FurnitureConfig;
  past: FurnitureConfig[];
  future: FurnitureConfig[];

  // Viewport & Inspector UI State
  language: AppLanguage;
  selectedPart: SelectedPart;
  hoveredPart: SelectedPart;
  unit: DimensionUnit;
  cameraPreset: CameraPreset;
  cameraTriggerId: number;
  projectionMode: ProjectionMode;
  showGrid: boolean;
  showDimensions: boolean;
  studioTheme: StudioTheme;
  explodedView: number; // 0 to 1
  openSections: Record<SidebarSectionId, boolean>;
  presetTransitionKey: number;

  // Modals & Drawers
  savedDesigns: SavedDesign[];
  savedModalOpen: boolean;
  exportModalOpen: boolean;
  quoteModalOpen: boolean;
  mobileDrawerTab: 'none' | 'configure' | 'specs';

  // Screenshot capture hook provided by 3D Viewport
  captureScreenshotFn: (() => string | null) | null;
  setCaptureScreenshotFn: (fn: (() => string | null) | null) => void;
  captureScreenshot: () => string | null;

  // Actions
  updateConfig: (
    updater: (draft: FurnitureConfig) => FurnitureConfig,
    recordHistory?: boolean
  ) => void;
  setProjectName: (name: string) => void;
  applyPreset: (presetId: string) => void;
  loadConfig: (cfg: FurnitureConfig) => void;
  resetDesign: () => void;
  undo: () => void;
  redo: () => void;

  setSelectedPart: (part: SelectedPart) => void;
  setHoveredPart: (part: SelectedPart) => void;
  setPanelOverride: (panelIndex: number, override: Partial<PanelOverride>) => void;
  clearPanelOverride: (panelIndex: number) => void;
  setComponentMaterial: (
    component:
      | 'primaryFacade'
      | 'accentFacade'
      | 'countertop'
      | 'sidePanels'
      | 'base'
      | 'core',
    material: MaterialSpec
  ) => void;

  setLanguage: (lang: AppLanguage) => void;
  setUnit: (unit: DimensionUnit) => void;
  triggerCameraPreset: (preset: CameraPreset) => void;
  setProjectionMode: (mode: ProjectionMode) => void;
  toggleGrid: () => void;
  toggleDimensions: () => void;
  toggleStudioTheme: () => void;
  setExplodedView: (val: number) => void;
  toggleSection: (id: SidebarSectionId) => void;
  openOnlySection: (id: SidebarSectionId) => void;

  setSavedModalOpen: (open: boolean) => void;
  setExportModalOpen: (open: boolean) => void;
  setQuoteModalOpen: (open: boolean) => void;
  setMobileDrawerTab: (tab: 'none' | 'configure' | 'specs') => void;

  saveCurrentDesign: (customName?: string) => SavedDesign;
  duplicateDesign: (designId: string) => void;
  deleteSavedDesign: (designId: string) => void;
  loadSavedDesign: (designId: string) => void;
}

const initialConfig = cloneConfig(FURNITURE_PRESETS[0].config);

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  config: initialConfig,
  past: [],
  future: [],

  language: loadInitialLanguage(),
  selectedPart: null,
  hoveredPart: null,
  unit: 'cm',
  cameraPreset: 'perspective',
  cameraTriggerId: 0,
  projectionMode: 'perspective',
  showGrid: true,
  showDimensions: true,
  studioTheme: 'dark-gallery',
  explodedView: 0,
  presetTransitionKey: 0,
  openSections: {
    presets: true,
    dimensions: true,
    geometry: true,
    'front-panels': false,
    'side-panels': false,
    countertop: false,
    materials: true,
    lighting: true,
    accessories: false,
    finishing: false,
  },

  savedDesigns: loadInitialSavedDesigns(),
  savedModalOpen: false,
  exportModalOpen: false,
  quoteModalOpen: false,
  mobileDrawerTab: 'none',

  captureScreenshotFn: null,
  setCaptureScreenshotFn: (fn) => set({ captureScreenshotFn: fn }),
  captureScreenshot: () => {
    const fn = get().captureScreenshotFn;
    return fn ? fn() : null;
  },

  updateConfig: (updater, recordHistory = true) => {
    const current = get().config;
    const next = updater(cloneConfig(current));
    if (recordHistory) {
      const nextPast = [...get().past, cloneConfig(current)].slice(-MAX_HISTORY);
      set({ config: next, past: nextPast, future: [] });
    } else {
      set({ config: next });
    }
  },

  setProjectName: (name) =>
    get().updateConfig((draft) => {
      draft.projectName = name;
      return draft;
    }),

  applyPreset: (presetId) => {
    const found = FURNITURE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    const current = get().config;
    const next = cloneConfig(found.config);
    set({
      config: next,
      past: [...get().past, cloneConfig(current)].slice(-MAX_HISTORY),
      future: [],
      selectedPart: null,
      presetTransitionKey: get().presetTransitionKey + 1,
    });
  },

  loadConfig: (cfg) => {
    const current = get().config;
    set({
      config: cloneConfig(cfg),
      past: [...get().past, cloneConfig(current)].slice(-MAX_HISTORY),
      future: [],
      selectedPart: null,
      presetTransitionKey: get().presetTransitionKey + 1,
    });
  },

  resetDesign: () => {
    const current = get().config;
    const basePreset =
      FURNITURE_PRESETS.find((p) => p.id === current.presetId) ?? FURNITURE_PRESETS[0];
    set({
      config: cloneConfig(basePreset.config),
      past: [...get().past, cloneConfig(current)].slice(-MAX_HISTORY),
      future: [],
      selectedPart: null,
      explodedView: 0,
      presetTransitionKey: get().presetTransitionKey + 1,
    });
  },

  undo: () => {
    const { past, config, future } = get();
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    set({
      config: cloneConfig(previous),
      past: past.slice(0, -1),
      future: [cloneConfig(config), ...future].slice(0, MAX_HISTORY),
    });
  },

  redo: () => {
    const { past, config, future } = get();
    if (future.length === 0) return;
    const next = future[0];
    set({
      config: cloneConfig(next),
      past: [...past, cloneConfig(config)].slice(-MAX_HISTORY),
      future: future.slice(1),
    });
  },

  setSelectedPart: (part) => set({ selectedPart: part }),
  setHoveredPart: (part) => set({ hoveredPart: part }),

  setPanelOverride: (panelIndex, override) =>
    get().updateConfig((draft) => {
      const prev = draft.materials.panelOverrides[panelIndex] ?? {};
      draft.materials.panelOverrides[panelIndex] = { ...prev, ...override };
      return draft;
    }),

  clearPanelOverride: (panelIndex) =>
    get().updateConfig((draft) => {
      delete draft.materials.panelOverrides[panelIndex];
      return draft;
    }),

  setComponentMaterial: (component, material) =>
    get().updateConfig((draft) => {
      draft.materials[component] = { ...material };
      return draft;
    }),

  setLanguage: (language) => {
    applyDocumentDirection(language);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
    set({ language });
  },

  setUnit: (unit) => set({ unit }),

  triggerCameraPreset: (preset) =>
    set({
      cameraPreset: preset,
      cameraTriggerId: get().cameraTriggerId + 1,
    }),

  setProjectionMode: (mode) => set({ projectionMode: mode }),
  toggleGrid: () => set({ showGrid: !get().showGrid }),
  toggleDimensions: () => set({ showDimensions: !get().showDimensions }),
  toggleStudioTheme: () =>
    set({
      studioTheme:
        get().studioTheme === 'dark-gallery' ? 'warm-showroom' : 'dark-gallery',
    }),
  setExplodedView: (val) => set({ explodedView: val }),

  toggleSection: (id) =>
    set({
      openSections: {
        ...get().openSections,
        [id]: !get().openSections[id],
      },
    }),

  openOnlySection: (id) =>
    set({
      openSections: {
        ...get().openSections,
        [id]: true,
      },
    }),

  setSavedModalOpen: (open) => set({ savedModalOpen: open }),
  setExportModalOpen: (open) => set({ exportModalOpen: open }),
  setQuoteModalOpen: (open) => set({ quoteModalOpen: open }),
  setMobileDrawerTab: (tab) => set({ mobileDrawerTab: tab }),

  saveCurrentDesign: (customName) => {
    const cfg = cloneConfig(get().config);
    const name = (customName ?? cfg.projectName).trim() || 'Untitled Design';
    cfg.projectName = name;
    const entry: SavedDesign = {
      id: `design-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      updatedAt: new Date().toISOString(),
      category: cfg.category,
      config: cfg,
    };
    const next = [entry, ...get().savedDesigns];
    persistDesigns(next);
    set({ savedDesigns: next, config: cfg });
    return entry;
  },

  duplicateDesign: (designId) => {
    const found = get().savedDesigns.find((d) => d.id === designId);
    if (!found) return;
    const copyCfg = cloneConfig(found.config);
    copyCfg.projectName = `${found.name} (Copy)`;
    const entry: SavedDesign = {
      id: `design-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: copyCfg.projectName,
      updatedAt: new Date().toISOString(),
      category: copyCfg.category,
      config: copyCfg,
    };
    const next = [entry, ...get().savedDesigns];
    persistDesigns(next);
    set({ savedDesigns: next });
  },

  deleteSavedDesign: (designId) => {
    const next = get().savedDesigns.filter((d) => d.id !== designId);
    persistDesigns(next);
    set({ savedDesigns: next });
  },

  loadSavedDesign: (designId) => {
    const found = get().savedDesigns.find((d) => d.id === designId);
    if (!found) return;
    get().loadConfig(found.config);
    set({ savedModalOpen: false });
  },
}));
