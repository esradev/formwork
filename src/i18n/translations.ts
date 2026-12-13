import { AppLanguage } from '@/src/types/configurator';
import {
  CountertopProfile,
  FacadePattern,
  LEDPosition,
  MaterialPresetId,
  ProductCategory,
  SidePanelShape,
} from '@/src/types/furniture';

export function isRtlLanguage(lang: AppLanguage): boolean {
  return lang === 'fa' || lang === 'ar';
}

export interface TranslationSchema {
  brandName: string;
  brandSubtitle: string;
  languageName: string;
  dirLabel: string;
  header: {
    renameProjectHint: string;
    undo: string;
    redo: string;
    reset: string;
    resetTitle: string;
    saved: string;
    export: string;
    requestQuote: string;
    language: string;
  };
  workspace: {
    collapseConfig: string;
    expandConfig: string;
    collapseProps: string;
    expandProps: string;
    configureTab: string;
    specsTab: string;
    configControlsDrawer: string;
    propsDimsDrawer: string;
    closeDrawer: string;
  };
  viewport: {
    orbitHint: string;
    edit: string;
    clearSelection: string;
    contextInterrupted: string;
    contextSuspended: string;
    restoreScene: string;
    dimW: string;
    dimH: string;
    dimD: string;
  };
  toolbar: {
    perspective3D: string;
    front: string;
    side: string;
    top: string;
    resetCamera: string;
    persp: string;
    ortho: string;
    toggleProjection: string;
    grid: string;
    toggleGrid: string;
    dims: string;
    toggleDims: string;
    gallery: string;
    showroom: string;
    toggleTheme: string;
    explode: string;
    toggleExplode: string;
  };
  sidebar: {
    configuration: string;
    facetsUnit: string;
    panelsUnit: string;
    gapUnit: string;
    asymShort: string;
    on: string;
    off: string;
    secPresets: string;
    secDimensions: string;
    secGeometry: string;
    secFrontPanels: string;
    secSidePanels: string;
    secCountertop: string;
    secMaterials: string;
    secLighting: string;
    secAccessories: string;
    secFinishing: string;
  };
  presetsPanel: {
    searchPlaceholder: string;
    clearSearch: string;
    all: string;
    reception: string;
    retail: string;
    desk: string;
    table: string;
    showingCount: string;
    clickToLoad: string;
    noMatches: string;
    active: string;
    select: string;
  };
  dimensionsPanel: {
    width: string;
    height: string;
    depth: string;
    baseHeight: string;
  };
  geometryPanel: {
    foldTessellation: string;
    origamiPlanes: string;
    crystallineFacets: string;
    facadePattern: string;
    zigzag: string;
    wave: string;
    modular: string;
    asymmetry: string;
    frontRake: string;
    cornerBevel: string;
  };
  frontPanelsPanel: {
    facetCount: string;
    foldAngle: string;
    reliefDepth: string;
    selectIndividual: string;
    clearCustom: string;
  };
  sidePanelsPanel: {
    wingProfile: string;
    wingAngle: string;
    shapes: Record<SidePanelShape, string>;
  };
  countertopPanel: {
    topProfile: string;
    slabThickness: string;
    frontOverhang: string;
    profiles: Record<CountertopProfile, string>;
  };
  materialsPanel: {
    targetComponent: string;
    targets: {
      primaryFacade: string;
      accentFacade: string;
      countertop: string;
      sidePanels: string;
      base: string;
      core: string;
    };
    accentDistribution: string;
    accentNone: string;
    accentHero: string;
    accentAlt: string;
    accentCluster: string;
    anchorPanel: string;
    materialLibrary: string;
    surfaceColor: string;
    metallic: string;
    roughness: string;
    reflectivity: string;
    surfaceTexture: string;
    textures: {
      none: string;
      'brushed-metal': string;
      'powder-coat': string;
      'wood-grain': string;
      'marble-vein': string;
    };
  };
  lightingPanel: {
    integratedLed: string;
    ledPlacement: string;
    positions: Record<LEDPosition, string>;
    colorTemp: string;
    warmWhite: string;
    neutralWhite: string;
    coolWhite: string;
    rgbColor: string;
    intensity: string;
    stripWidth: string;
  };
  accessoriesPanel: {
    transactionRiser: string;
    transactionRiserHint: string;
    riserElevation: string;
    bagShelf: string;
    bagShelfHint: string;
    displayVitrine: string;
    displayVitrineHint: string;
    storagePedestal: string;
    storagePedestalHint: string;
    cableGrommet: string;
    cableGrommetHint: string;
  };
  finishingPanel: {
    seamGap: string;
    shadowTrim: string;
    levelingFeet: string;
    chamferPolish: string;
  };
  propertiesSidebar: {
    title: string;
    selectedComponent: string;
    clearSelection: string;
    panelZOffset: string;
    panelPitchTilt: string;
    resetPanelOverride: string;
    assignSurfaceMaterial: string;
    customTint: string;
    customFinish: string;
    emptySelectionHint: string;
    overallEnvelope: string;
    width: string;
    height: string;
    depth: string;
    facadeClearHeight: string;
    estWeight: string;
    countertopAndBase: string;
    countertopSpan: string;
    slabThickness: string;
    basePlinth: string;
    plinthHeight: string;
    totalFacetArea: string;
    materialSchedule: string;
    primary: string;
    accent: string;
    countertop: string;
    ledStrip: string;
    disabled: string;
    panelSchedule: string;
    pcs: string;
    accentBadge: string;
  };
  parts: {
    frontFacetPrefix: string;
    countertopSlab: string;
    leftWing: string;
    rightWing: string;
    basePlinth: string;
    innerCarcass: string;
  };
  categories: Record<ProductCategory, string>;
  units: {
    cm: string;
    mm: string;
    kg: string;
    m2: string;
    deg: string;
  };
  savedModal: {
    title: string;
    subtitle: string;
    close: string;
    saveAs: string;
    projectNamePlaceholder: string;
    saveBtn: string;
    savedToast: string;
    emptyState: string;
    facetsLabel: string;
    load: string;
    duplicate: string;
    delete: string;
    importJson: string;
    invalidJson: string;
  };
  exportModal: {
    title: string;
    subtitle: string;
    close: string;
    previewUnavailable: string;
    specSubtitle: string;
    frontFacets: string;
    panelsWord: string;
    primaryFinish: string;
    accentFinish: string;
    countertop: string;
    ledIllumination: string;
    none: string;
    estWeight: string;
    printSpec: string;
    exportJson: string;
    downloadPng: string;
  };
  quoteModal: {
    title: string;
    subtitle: string;
    close: string;
    preparedTitle: string;
    preparedTextA: string;
    preparedTextB: string;
    preparedTextC: string;
    returnBtn: string;
    previewCaptured: string;
    dimensionsLabel: string;
    panelConfigLabel: string;
    foldWord: string;
    sidesWord: string;
    primaryMaterial: string;
    accentMaterial: string;
    countertop: string;
    ledLighting: string;
    disabled: string;
    accessoriesTrim: string;
    standardShell: string;
    customerName: string;
    customerPlaceholder: string;
    company: string;
    companyPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    validationError: string;
    cancel: string;
    submit: string;
    submitting: string;
    riserItem: string;
    grommetItem: string;
    bagShelfItem: string;
    pedestalItem: string;
  };
  materials: Record<Exclude<MaterialPresetId, 'custom'>, string>;
  presets: Record<string, { name: string; subtitle: string }>;
  facadePatterns: Record<FacadePattern, string>;
}

const EN: TranslationSchema = {
  brandName: 'METAL SIGN',
  brandSubtitle: '3D Polygonal Metal Furniture Studio',
  languageName: 'English',
  dirLabel: 'LTR',
  header: {
    renameProjectHint: 'Click to rename project',
    undo: 'Undo',
    redo: 'Redo',
    reset: 'Reset',
    resetTitle: 'Reset to preset defaults',
    saved: 'Saved',
    export: 'Export',
    requestQuote: 'Request Quote',
    language: 'Language',
  },
  workspace: {
    collapseConfig: 'Collapse Configuration',
    expandConfig: 'Expand Configuration',
    collapseProps: 'Collapse Properties',
    expandProps: 'Expand Properties',
    configureTab: 'Configure',
    specsTab: 'Specs & Part',
    configControlsDrawer: 'Configuration Controls',
    propsDimsDrawer: 'Properties & Dimensions',
    closeDrawer: 'Close drawer',
  },
  viewport: {
    orbitHint: 'Orbit: Drag · Zoom: Scroll · Select: Click Panel',
    edit: 'Edit',
    clearSelection: 'Clear selection',
    contextInterrupted: '3D Viewport Context Interrupted',
    contextSuspended: 'The WebGL graphics context was temporarily suspended by the browser.',
    restoreScene: 'Restore 3D Scene',
    dimW: 'W',
    dimH: 'H',
    dimD: 'D',
  },
  toolbar: {
    perspective3D: '3D',
    front: 'Front',
    side: 'Side',
    top: 'Top',
    resetCamera: 'Reset Camera',
    persp: 'Persp',
    ortho: 'Ortho',
    toggleProjection: 'Toggle Perspective / Orthographic Projection',
    grid: 'Grid',
    toggleGrid: 'Toggle Studio Floor Grid',
    dims: 'Dims',
    toggleDims: 'Toggle 3D Dimensions',
    gallery: 'Gallery',
    showroom: 'Showroom',
    toggleTheme: 'Toggle Studio Environment',
    explode: 'Explode',
    toggleExplode: 'Toggle Exploded Assembly View',
  },
  sidebar: {
    configuration: 'Configuration',
    facetsUnit: 'Facets',
    panelsUnit: 'panels',
    gapUnit: 'gap',
    asymShort: 'asym',
    on: 'On',
    off: 'Off',
    secPresets: '1. Product Presets',
    secDimensions: '2. Dimensions',
    secGeometry: '3. Main Geometry',
    secFrontPanels: '4. Front Panels',
    secSidePanels: '5. Side Panels',
    secCountertop: '6. Countertop',
    secMaterials: '7. Materials',
    secLighting: '8. LED Lighting',
    secAccessories: '9. Accessories',
    secFinishing: '10. Finishing Details',
  },
  presetsPanel: {
    searchPlaceholder: 'Search 20 furniture presets...',
    clearSearch: 'Clear search',
    all: 'All',
    reception: 'Reception',
    retail: 'Retail',
    desk: 'Desk',
    table: 'Table',
    showingCount: 'Showing {shown} of {total} designs',
    clickToLoad: 'Click to load into 3D',
    noMatches: 'No presets match "{query}".',
    active: 'Active',
    select: 'Select',
  },
  dimensionsPanel: {
    width: 'Overall Width',
    height: 'Overall Height',
    depth: 'Overall Depth',
    baseHeight: 'Base Plinth Height',
  },
  geometryPanel: {
    foldTessellation: 'Fold Tessellation',
    origamiPlanes: 'Origami Planes',
    crystallineFacets: 'Crystalline Facets',
    facadePattern: 'Facade Pattern',
    zigzag: 'Zigzag',
    wave: 'Wave',
    modular: 'Modular',
    asymmetry: 'Architectural Asymmetry',
    frontRake: 'Facade Rake Angle',
    cornerBevel: 'Corner Bevel Intensity',
  },
  frontPanelsPanel: {
    facetCount: 'Front Facet Count',
    foldAngle: 'Facet Fold Angle',
    reliefDepth: 'Panel Relief Depth',
    selectIndividual: 'Select Individual Panel',
    clearCustom: 'Clear {count} custom',
  },
  sidePanelsPanel: {
    wingProfile: 'Side Wing Profile',
    wingAngle: 'Side Wing Angle',
    shapes: {
      faceted: 'Faceted',
      angular: 'Angular',
      tapered: 'Tapered',
      vertical: 'Vertical',
      open: 'Open',
    },
  },
  countertopPanel: {
    topProfile: 'Top Profile',
    slabThickness: 'Slab Thickness',
    frontOverhang: 'Front Overhang',
    profiles: {
      chamfered: 'Chamfered',
      straight: 'Straight',
      polygonal: 'Polygonal',
      hexagonal: 'Hexagonal',
      octagonal: 'Octagonal',
    },
  },
  materialsPanel: {
    targetComponent: 'Target Component',
    targets: {
      primaryFacade: 'Primary Facade',
      accentFacade: 'Accent Facets',
      countertop: 'Countertop',
      sidePanels: 'Side Wings',
      base: 'Base Plinth',
      core: 'Inner Core',
    },
    accentDistribution: 'Accent Distribution',
    accentNone: 'None',
    accentHero: 'Hero',
    accentAlt: 'Alt',
    accentCluster: 'Cluster',
    anchorPanel: 'Anchor Panel #',
    materialLibrary: 'Material Library',
    surfaceColor: 'Surface Color',
    metallic: 'Metallic',
    roughness: 'Roughness',
    reflectivity: 'Reflectivity',
    surfaceTexture: 'Surface Texture',
    textures: {
      none: 'Smooth',
      'brushed-metal': 'Brushed',
      'powder-coat': 'Matte Coat',
      'wood-grain': 'Wood',
      'marble-vein': 'Marble',
    },
  },
  lightingPanel: {
    integratedLed: 'Integrated LED Strip',
    ledPlacement: 'LED Placement',
    positions: {
      'under-base': 'Under Base',
      'under-counter': 'Under Counter',
      'base-and-counter': 'Base + Counter',
      'panel-seams': 'Panel Seams',
    },
    colorTemp: 'Color Temperature',
    warmWhite: 'Warm 3000K',
    neutralWhite: 'Neutral 4000K',
    coolWhite: 'Cool 6000K',
    rgbColor: 'RGB Light Color',
    intensity: 'LED Intensity',
    stripWidth: 'LED Strip Width',
  },
  accessoriesPanel: {
    transactionRiser: 'Transaction Riser Shelf',
    transactionRiserHint: 'Elevated guest counter overhang',
    riserElevation: 'Riser Elevation',
    bagShelf: 'Visitor Bag Ledge',
    bagShelfHint: 'Cantilevered front folded steel shelf',
    displayVitrine: 'Display Vitrine Well',
    displayVitrineHint: 'Recessed showcase tray under glass top',
    storagePedestal: 'Staff Storage Pedestal',
    storagePedestalHint: '3-drawer steel cabinet module',
    cableGrommet: 'Machined Cable Grommet',
    cableGrommetHint: 'Flush anodized power pass-through',
  },
  finishingPanel: {
    seamGap: 'Panel Reveal Seam Gap',
    shadowTrim: 'Recessed Seam Shadow Trim',
    levelingFeet: 'Machined Leveling Feet',
    chamferPolish: 'Polished Chamfer Clearcoat',
  },
  propertiesSidebar: {
    title: 'Properties & Specs',
    selectedComponent: 'Selected Component',
    clearSelection: 'Clear selection',
    panelZOffset: 'Panel Z-Offset',
    panelPitchTilt: 'Panel Pitch Tilt',
    resetPanelOverride: 'Reset Panel Override',
    assignSurfaceMaterial: 'Assign Surface Material',
    customTint: 'Custom Tint',
    customFinish: 'Custom Finish',
    emptySelectionHint:
      'Click any polygonal panel, countertop, side wing, or plinth in the 3D viewport to inspect and customize it individually.',
    overallEnvelope: 'Overall Envelope',
    width: 'Width',
    height: 'Height',
    depth: 'Depth',
    facadeClearHeight: 'Facade Clear Height',
    estWeight: 'Est. Weight',
    countertopAndBase: 'Countertop & Base',
    countertopSpan: 'Countertop Span',
    slabThickness: 'Slab Thickness',
    basePlinth: 'Base Plinth',
    plinthHeight: 'Plinth Height',
    totalFacetArea: 'Total Facet Area',
    materialSchedule: 'Material Schedule',
    primary: 'Primary',
    accent: 'Accent',
    countertop: 'Countertop',
    ledStrip: 'LED Strip',
    disabled: 'Disabled',
    panelSchedule: 'Polygonal Panel Schedule',
    pcs: 'pcs',
    accentBadge: 'Accent',
  },
  parts: {
    frontFacetPrefix: 'Front Facet F-',
    countertopSlab: 'Countertop Slab',
    leftWing: 'Left Side Wing',
    rightWing: 'Right Side Wing',
    basePlinth: 'Structural Base Plinth',
    innerCarcass: 'Inner Structural Carcass',
  },
  categories: {
    'reception-desk': 'Reception Desk',
    'office-counter': 'Office Counter',
    'retail-counter': 'Retail Counter',
    'office-desk': 'Office Desk',
    'polygonal-table': 'Polygonal Table',
    custom: 'Custom Geometry',
  },
  units: {
    cm: 'cm',
    mm: 'mm',
    kg: 'kg',
    m2: 'm²',
    deg: '°',
  },
  savedModal: {
    title: 'Saved Designs & Project Files',
    subtitle: 'Save locally in browser storage, duplicate variants, or import JSON.',
    close: 'Close saved designs',
    saveAs: 'Save Current Design As',
    projectNamePlaceholder: 'Project name...',
    saveBtn: 'Save Design',
    savedToast: 'Saved "{name}" locally.',
    emptyState:
      'No saved designs yet. Save your current configuration above to build your library.',
    facetsLabel: 'facets',
    load: 'Load',
    duplicate: 'Duplicate design',
    delete: 'Delete design',
    importJson: 'Import JSON',
    invalidJson: 'Invalid configuration JSON file.',
  },
  exportModal: {
    title: 'Export Design & Technical Specification',
    subtitle: 'Download 3D PNG preview, JSON geometry blueprint, or printable spec sheet.',
    close: 'Close export dialog',
    previewUnavailable: '3D Preview Snapshot Unavailable',
    specSubtitle: 'Architectural Specification',
    frontFacets: 'Front Facets',
    panelsWord: 'panels',
    primaryFinish: 'Primary Finish',
    accentFinish: 'Accent Finish',
    countertop: 'Countertop',
    ledIllumination: 'LED Illumination',
    none: 'None',
    estWeight: 'Est. Fabrication Weight',
    printSpec: 'Print Spec Sheet',
    exportJson: 'Export JSON',
    downloadPng: 'Download PNG',
  },
  quoteModal: {
    title: 'Request Fabrication Quotation',
    subtitle: 'Review your bespoke polygonal specification and submit for engineering pricing.',
    close: 'Close quote modal',
    preparedTitle: 'Quotation Specification Prepared',
    preparedTextA: 'Your configuration for',
    preparedTextB: 'has been logged under reference',
    preparedTextC:
      'Our fabrication team will review tolerances and respond with a custom quote.',
    returnBtn: 'Return to Configurator',
    previewCaptured: '3D Preview Captured',
    dimensionsLabel: 'Dimensions (W×H×D)',
    panelConfigLabel: 'Panel Configuration',
    foldWord: 'fold',
    sidesWord: 'sides',
    primaryMaterial: 'Primary Material',
    accentMaterial: 'Accent Material',
    countertop: 'Countertop',
    ledLighting: 'LED Lighting',
    disabled: 'Disabled',
    accessoriesTrim: 'Accessories & Trim',
    standardShell: 'Standard shell',
    customerName: 'Customer Name *',
    customerPlaceholder: 'Alex Mercer',
    company: 'Studio / Company (Optional)',
    companyPlaceholder: 'Mercer Architecture Group',
    phone: 'Phone Number *',
    phonePlaceholder: '+1 (555) 234-5678',
    email: 'Email Address *',
    emailPlaceholder: 'alex@studio.com',
    notes: 'Additional Notes & Site Requirements',
    notesPlaceholder: 'Delivery access, custom cable cutouts, timeline, or finish samples...',
    validationError: 'Please enter your name, email address, and phone number.',
    cancel: 'Cancel',
    submit: 'Submit Quote Request',
    submitting: 'Submitting...',
    riserItem: 'Transaction Riser (+{h} cm)',
    grommetItem: 'Machined Cable Grommet',
    bagShelfItem: 'Visitor Bag Ledge',
    pedestalItem: '3-Drawer Storage Pedestal',
  },
  materials: {
    'matte-black-metal': 'Matte Black Steel',
    'graphite-metal': 'Dark Graphite Steel',
    'matte-white-metal': 'Matte White Steel',
    'brushed-stainless': 'Brushed Stainless Steel',
    'brushed-gold': 'Brushed Champagne Gold',
    'bronze-metal': 'Architectural Bronze',
    'anodized-aluminum': 'Anodized Slate Aluminum',
    'dark-wood': 'Smoked Walnut Veneer',
    'natural-wood': 'Natural White Oak',
    marble: 'Nero / Travertine Marble',
    'tempered-glass': 'Smoked Tempered Glass',
  },
  presets: {
    'obsidian-reception': {
      name: 'Obsidian Reception',
      subtitle: 'Matte black folded steel with deep asymmetric facets and warm plinth LED',
    },
    'arctic-reception': {
      name: 'Arctic Reception',
      subtitle: 'Matte white architectural shell with crisp minimalist bevels and neutral light',
    },
    'royal-facet': {
      name: 'Royal Facet',
      subtitle: 'Matte black & brushed bronze multi-layered crystalline facade with warm crown glow',
    },
    'titanium-edge': {
      name: 'Titanium Edge',
      subtitle: 'Brushed metallic steel planes with sharp chamfered profile and cool LED rim',
    },
    'dynamic-wave': {
      name: 'Dynamic Wave',
      subtitle: 'Alternating wave-modulated facet heights with backlit LED seam accents',
    },
    'wood-fusion': {
      name: 'Wood Fusion',
      subtitle: 'Matte black metal shell paired with natural oak faceted wings and warm glow',
    },
    'compact-studio': {
      name: 'Compact Studio',
      subtitle: 'Space-efficient asymmetric origami counter engineered for boutique studios',
    },
    'grand-corporate': {
      name: 'Grand Corporate',
      subtitle: 'Wide monumental lobby counter with elevated riser shelf and brushed gold inlays',
    },
    'retail-vertex': {
      name: 'Retail Vertex',
      subtitle: 'Bold dark graphite retail checkout with high-contrast copper-gold center vertex',
    },
    'cafe-geometry': {
      name: 'Cafe Geometry',
      subtitle: 'Warm espresso-oak top and bronze folded steel service counter with bag ledge',
    },
    'diamond-display': {
      name: 'Diamond Display',
      subtitle: 'Faceted retail showcase with smoked tempered glass top and illuminated vitrine',
    },
    'info-point': {
      name: 'Info Point',
      subtitle: 'Compact high-visibility kiosk counter with dual-tone matte black & gold vertex',
    },
    'executive-blade': {
      name: 'Executive Blade',
      subtitle: 'Architectural open-legroom executive desk on swept folded steel blade supports',
    },
    'industrial-workstation': {
      name: 'Industrial Workstation',
      subtitle: 'Graphite folded steel studio desk with modular diagonal truss legs',
    },
    'cyber-desk': {
      name: 'Cyber Desk',
      subtitle: 'Futuristic matte black workstation with sharp angular legs and cool cyan LED trim',
    },
    'vertex-conference': {
      name: 'Vertex Conference',
      subtitle: 'Monumental 3-meter octagonal conference table over twin faceted steel prisms',
    },
    'prism-coffee': {
      name: 'Prism Coffee',
      subtitle: 'Low sculptural faceted lounge table in brushed metal over recessed plinth',
    },
    'hexa-side-table': {
      name: 'Hexa Side Table',
      subtitle: 'Compact geometric hexagonal top balanced on a chamfered metal pedestal',
    },
    'polygon-dining': {
      name: 'Polygon Dining',
      subtitle: 'Architectural dining table pairing smoked oak slab with split V-trestle steel',
    },
    'sculpt-console': {
      name: 'Sculpt Console',
      subtitle: 'Slim gallery console with marble top over an asymmetric folded metal ribbon',
    },
  },
  facadePatterns: {
    zigzag: 'Zigzag',
    wave: 'Wave',
    modular: 'Modular',
  },
};

const FA: TranslationSchema = {
  brandName: 'METAL SIGN',
  brandSubtitle: 'استودیو مبلمان فلزی چندضلعی سه‌بعدی',
  languageName: 'فارسی',
  dirLabel: 'RTL',
  header: {
    renameProjectHint: 'برای تغییر نام پروژه کلیک کنید',
    undo: 'بازگشت',
    redo: 'تکرار',
    reset: 'بازنشانی',
    resetTitle: 'بازگردانی به تنظیمات پیش‌فرض مدل',
    saved: 'ذخیره‌شده‌ها',
    export: 'خروجی',
    requestQuote: 'درخواست پیش‌فاکتور',
    language: 'زبان',
  },
  workspace: {
    collapseConfig: 'بستن پنل تنظیمات',
    expandConfig: 'باز کردن پنل تنظیمات',
    collapseProps: 'بستن پنل مشخصات',
    expandProps: 'باز کردن پنل مشخصات',
    configureTab: 'پیکربندی',
    specsTab: 'مشخصات و اجزا',
    configControlsDrawer: 'تنظیمات مدل',
    propsDimsDrawer: 'مشخصات و ابعاد',
    closeDrawer: 'بستن پنجره',
  },
  viewport: {
    orbitHint: 'چرخش: کشیدن · بزرگ‌نمایی: اسکرول · انتخاب قطعه: کلیک',
    edit: 'ویرایش',
    clearSelection: 'لغو انتخاب',
    contextInterrupted: 'ارتباط گرافیکی سه‌بعدی متوقف شد',
    contextSuspended: 'مرورگر به‌طور موقت پردازش WebGL را متوقف کرد.',
    restoreScene: 'بازیابی صحنه سه‌بعدی',
    dimW: 'عرض',
    dimH: 'ارتفاع',
    dimD: 'عمق',
  },
  toolbar: {
    perspective3D: 'سه‌بعدی',
    front: 'نما',
    side: 'کنار',
    top: 'بالا',
    resetCamera: 'بازنشانی دوربین',
    persp: 'پرسپکتیو',
    ortho: 'ارتوگرافیک',
    toggleProjection: 'تغییر حالت پرسپکتیو / ارتوگرافیک',
    grid: 'شبکه',
    toggleGrid: 'نمایش یا مخفی‌کردن شبکه کف استودیو',
    dims: 'ابعاد',
    toggleDims: 'نمایش یا مخفی‌کردن خطوط اندازه سه‌بعدی',
    gallery: 'گالری',
    showroom: 'شوروم',
    toggleTheme: 'تغییر نورپردازی استودیو',
    explode: 'انفجاری',
    toggleExplode: 'نمایش نمای انفجاری قطعات',
  },
  sidebar: {
    configuration: 'پیکربندی مهندسی',
    facetsUnit: 'وجه',
    panelsUnit: 'پنل',
    gapUnit: 'درز',
    asymShort: 'عدم‌تقارن',
    on: 'روشن',
    off: 'خاموش',
    secPresets: '۱. مدل‌های آماده',
    secDimensions: '۲. ابعاد کلی',
    secGeometry: '۳. هندسه اصلی',
    secFrontPanels: '۴. پنل‌های نما',
    secSidePanels: '۵. پنل‌های کناری',
    secCountertop: '۶. صفحه رویه',
    secMaterials: '۷. متریال و رنگ',
    secLighting: '۸. نورپردازی LED',
    secAccessories: '۹. تجهیزات جانبی',
    secFinishing: '۱۰. جزئیات پرداخت',
  },
  presetsPanel: {
    searchPlaceholder: 'جستجو در ۲۰ مدل آماده مبلمان...',
    clearSearch: 'پاک کردن جستجو',
    all: 'همه',
    reception: 'پذیرش',
    retail: 'فروشگاهی',
    desk: 'میز کار',
    table: 'میزها',
    showingCount: 'نمایش {shown} از {total} طرح',
    clickToLoad: 'برای بارگذاری در سه‌بعدی کلیک کنید',
    noMatches: 'هیچ مدلی با «{query}» مطابقت ندارد.',
    active: 'فعال',
    select: 'انتخاب',
  },
  dimensionsPanel: {
    width: 'عرض کلی',
    height: 'ارتفاع کلی',
    depth: 'عمق کلی',
    baseHeight: 'ارتفاع پایه (پاخور)',
  },
  geometryPanel: {
    foldTessellation: 'شبکه‌بندی شکست‌ها',
    origamiPlanes: 'سطوح اوریگامی',
    crystallineFacets: 'وجوه کریستالی',
    facadePattern: 'الگوی نمای چندضلعی',
    zigzag: 'زیگزاگ',
    wave: 'موج‌دار',
    modular: 'ماژولار',
    asymmetry: 'عدم‌تقارن معماری',
    frontRake: 'زاویه شیب نما',
    cornerBevel: 'شدت پخ لبه‌ها',
  },
  frontPanelsPanel: {
    facetCount: 'تعداد وجوه نما',
    foldAngle: 'زاویه شکست وجوه',
    reliefDepth: 'عمق برجستگی پنل',
    selectIndividual: 'انتخاب پنل منفرد',
    clearCustom: 'حذف {count} تنظیم دستی',
  },
  sidePanelsPanel: {
    wingProfile: 'فرم بال کناری',
    wingAngle: 'زاویه بال کناری',
    shapes: {
      faceted: 'چندوجهی',
      angular: 'زاویه‌دار',
      tapered: 'مخروطی',
      vertical: 'عمودی',
      open: 'باز',
    },
  },
  countertopPanel: {
    topProfile: 'پروفیل صفحه رویه',
    slabThickness: 'ضخامت صفحه',
    frontOverhang: 'پیش‌آمدگی جلو',
    profiles: {
      chamfered: 'پخ‌دار',
      straight: 'ساده',
      polygonal: 'چندضلعی',
      hexagonal: 'شش‌ضلعی',
      octagonal: 'هشت‌ضلعی',
    },
  },
  materialsPanel: {
    targetComponent: 'بخش هدف',
    targets: {
      primaryFacade: 'نمای اصلی',
      accentFacade: 'وجوه تاکیدی',
      countertop: 'صفحه رویه',
      sidePanels: 'بال‌های کناری',
      base: 'پایه و پاخور',
      core: 'بدنه داخلی',
    },
    accentDistribution: 'توزیع رنگ تاکیدی',
    accentNone: 'بدون تاکید',
    accentHero: 'تک‌شاخص',
    accentAlt: 'یکی‌درمیان',
    accentCluster: 'خوشه‌ای',
    anchorPanel: 'شماره پنل شاخص',
    materialLibrary: 'کتابخانه متریال',
    surfaceColor: 'رنگ سطح',
    metallic: 'فلزی بودن',
    roughness: 'زبری سطح',
    reflectivity: 'بازتاب نور',
    surfaceTexture: 'بافت سطح',
    textures: {
      none: 'صاف',
      'brushed-metal': 'خش‌دار',
      'powder-coat': 'پودری مات',
      'wood-grain': 'رگه چوب',
      'marble-vein': 'رگه سنگ',
    },
  },
  lightingPanel: {
    integratedLed: 'نوار نور مخفی LED',
    ledPlacement: 'محل نصب LED',
    positions: {
      'under-base': 'زیر پایه',
      'under-counter': 'زیر صفحه',
      'base-and-counter': 'پایه و صفحه',
      'panel-seams': 'شیار پنل‌ها',
    },
    colorTemp: 'دمای رنگ نور',
    warmWhite: 'آفتابی ۳۰۰۰K',
    neutralWhite: 'نچرال ۴۰۰۰K',
    coolWhite: 'مهتابی ۶۰۰۰K',
    rgbColor: 'رنگ دلخواه نور RGB',
    intensity: 'شدت نور LED',
    stripWidth: 'عرض نوار نور',
  },
  accessoriesPanel: {
    transactionRiser: 'پیشخوان بالایی مراجعه‌کننده',
    transactionRiserHint: 'صفحه مرتفع برای تحویل و امضا',
    riserElevation: 'ارتفاع پیشخوان بالایی',
    bagShelf: 'طاقچه کیف مراجعه‌کننده',
    bagShelfHint: 'رف فلزی تاشو در جلوی کانتر',
    displayVitrine: 'محفظه ویترین نمایش',
    displayVitrineHint: 'سینی نمایش زیر صفحه شیشه‌ای',
    storagePedestal: 'فایل کشودار پرسنل',
    storagePedestalHint: 'ماژول کمد فلزی ۳ کشو',
    cableGrommet: 'درپوش عبور کابل آنودایز',
    cableGrommetHint: 'خروجی هم‌سطح برق و شبکه',
  },
  finishingPanel: {
    seamGap: 'فاصله درز بین پنل‌ها',
    shadowTrim: 'نوار سایه‌خط پشت درزها',
    levelingFeet: 'پایه رگلاژ ماشین‌کاری‌شده',
    chamferPolish: 'پوشش براق لبه‌های پخ‌خورده',
  },
  propertiesSidebar: {
    title: 'مشخصات و ابعاد',
    selectedComponent: 'قطعه انتخاب‌شده',
    clearSelection: 'لغو انتخاب',
    panelZOffset: 'جابجایی عمق پنل',
    panelPitchTilt: 'شیب عمودی پنل',
    resetPanelOverride: 'بازنشانی تنظیم پنل',
    assignSurfaceMaterial: 'انتخاب متریال سطح',
    customTint: 'رنگ سفارشی',
    customFinish: 'پرداخت سفارشی',
    emptySelectionHint:
      'روی هر پنل چندضلعی، صفحه رویه، بال کناری یا پایه در نمای سه‌بعدی کلیک کنید تا به‌صورت جداگانه ویرایش شود.',
    overallEnvelope: 'ابعاد کلی سازه',
    width: 'عرض',
    height: 'ارتفاع',
    depth: 'عمق',
    facadeClearHeight: 'ارتفاع مفید نما',
    estWeight: 'وزن تقریبی',
    countertopAndBase: 'صفحه رویه و پایه',
    countertopSpan: 'ابعاد صفحه رویه',
    slabThickness: 'ضخامت رویه',
    basePlinth: 'ابعاد پایه',
    plinthHeight: 'ارتفاع پاخور',
    totalFacetArea: 'مساحت کل وجوه',
    materialSchedule: 'جدول متریال‌ها',
    primary: 'متریال اصلی',
    accent: 'متریال تاکیدی',
    countertop: 'صفحه رویه',
    ledStrip: 'نوار LED',
    disabled: 'غیرفعال',
    panelSchedule: 'لیست پنل‌های چندضلعی',
    pcs: 'عدد',
    accentBadge: 'تاکیدی',
  },
  parts: {
    frontFacetPrefix: 'وجه نما F-',
    countertopSlab: 'صفحه رویه',
    leftWing: 'بال کناری چپ',
    rightWing: 'بال کناری راست',
    basePlinth: 'پایه سازه‌ای',
    innerCarcass: 'اسکلت و بدنه داخلی',
  },
  categories: {
    'reception-desk': 'کانتر پذیرش',
    'office-counter': 'پیشخوان اداری',
    'retail-counter': 'کانتر فروشگاهی',
    'office-desk': 'میز کار اداری',
    'polygonal-table': 'میز چندضلعی',
    custom: 'طراحی سفارشی',
  },
  units: {
    cm: 'سانتی‌متر',
    mm: 'میلی‌متر',
    kg: 'کیلوگرم',
    m2: 'مترمربع',
    deg: '°',
  },
  savedModal: {
    title: 'طرح‌های ذخیره‌شده و فایل‌های پروژه',
    subtitle: 'ذخیره در حافظه مرورگر، تکثیر نسخه‌ها یا ورود فایل JSON.',
    close: 'بستن پنجره ذخیره‌شده‌ها',
    saveAs: 'ذخیره طرح فعلی با نام',
    projectNamePlaceholder: 'نام پروژه...',
    saveBtn: 'ذخیره طرح',
    savedToast: 'طرح «{name}» به‌صورت محلی ذخیره شد.',
    emptyState:
      'هنوز طرحی ذخیره نشده است. برای ساخت آرشیو، پیکربندی فعلی را در بالا ذخیره کنید.',
    facetsLabel: 'وجه',
    load: 'بارگذاری',
    duplicate: 'تکثیر طرح',
    delete: 'حذف طرح',
    importJson: 'ورود JSON',
    invalidJson: 'فایل پیکربندی JSON نامعتبر است.',
  },
  exportModal: {
    title: 'خروجی طراحی و برگه مشخصات فنی',
    subtitle: 'دانلود تصویر رندر PNG، نقشه JSON یا چاپ برگه مشخصات فنی.',
    close: 'بستن پنجره خروجی',
    previewUnavailable: 'پیش‌نمایش سه‌بعدی در دسترس نیست',
    specSubtitle: 'مشخصات فنی و معماری',
    frontFacets: 'وجوه نما',
    panelsWord: 'پنل',
    primaryFinish: 'پوشش اصلی',
    accentFinish: 'پوشش تاکیدی',
    countertop: 'صفحه رویه',
    ledIllumination: 'نورپردازی LED',
    none: 'ندارد',
    estWeight: 'وزن تقریبی ساخت',
    printSpec: 'چاپ برگه مشخصات',
    exportJson: 'خروجی JSON',
    downloadPng: 'دانلود تصویر PNG',
  },
  quoteModal: {
    title: 'درخواست پیش‌فاکتور ساخت',
    subtitle: 'مشخصات مدل چندضلعی خود را بررسی کرده و برای برآورد قیمت مهندسی ارسال کنید.',
    close: 'بستن پنجره پیش‌فاکتور',
    preparedTitle: 'درخواست پیش‌فاکتور ثبت شد',
    preparedTextA: 'پیکربندی شما برای پروژه',
    preparedTextB: 'با کد پیگیری زیر ثبت گردید:',
    preparedTextC:
      'تیم فنی متال ساین پس از بررسی جزئیات ساخت، پیش‌فاکتور اختصاصی را برای شما ارسال خواهد کرد.',
    returnBtn: 'بازگشت به استودیو طراحی',
    previewCaptured: 'تصویر سه‌بعدی ثبت شد',
    dimensionsLabel: 'ابعاد کلی (عرض×ارتفاع×عمق)',
    panelConfigLabel: 'پیکربندی پنل‌ها',
    foldWord: 'شکست',
    sidesWord: 'کنار',
    primaryMaterial: 'متریال اصلی',
    accentMaterial: 'متریال تاکیدی',
    countertop: 'صفحه رویه',
    ledLighting: 'نورپردازی LED',
    disabled: 'غیرفعال',
    accessoriesTrim: 'تجهیزات و یراق‌آلات',
    standardShell: 'بدنه استاندارد',
    customerName: 'نام و نام خانوادگی *',
    customerPlaceholder: 'آرش محمدی',
    company: 'استودیو / شرکت (اختیاری)',
    companyPlaceholder: 'گروه معماری پارس',
    phone: 'شماره تماس *',
    phonePlaceholder: '+98 912 000 0000',
    email: 'ایمیل *',
    emailPlaceholder: 'info@studio.com',
    notes: 'توضیحات تکمیلی و شرایط نصب',
    notesPlaceholder: 'دسترسی حمل‌ونقل، محل عبور کابل‌ها، زمان‌بندی تحویل یا نمونه متریال...',
    validationError: 'لطفاً نام، آدرس ایمیل و شماره تماس خود را وارد کنید.',
    cancel: 'انصراف',
    submit: 'ارسال درخواست پیش‌فاکتور',
    submitting: 'در حال ارسال...',
    riserItem: 'پیشخوان بالایی (+{h} سانتی‌متر)',
    grommetItem: 'درپوش عبور کابل آنودایز',
    bagShelfItem: 'طاقچه کیف مراجعه‌کننده',
    pedestalItem: 'فایل کشودار ۳ طبقه',
  },
  materials: {
    'matte-black-metal': 'فولاد مشکی مات',
    'graphite-metal': 'فولاد گرافیتی تیره',
    'matte-white-metal': 'فولاد سفید مات',
    'brushed-stainless': 'استیل خش‌دار نقره‌ای',
    'brushed-gold': 'طلایی شامپاینی خش‌دار',
    'bronze-metal': 'برنز معماری',
    'anodized-aluminum': 'آلومینیوم آنودایز دودی',
    'dark-wood': 'روکش چوب گردو دودی',
    'natural-wood': 'چوب بلوط سفید طبیعی',
    marble: 'سنگ مرمر نرو / تراورتن',
    'tempered-glass': 'شیشه سکوریت دودی',
  },
  presets: {
    'obsidian-reception': {
      name: 'پذیرش آبسیدین',
      subtitle: 'فولاد مشکی مات با وجوه مثلثی نامتقارن عمیق و نور مخفی آفتابی کف',
    },
    'arctic-reception': {
      name: 'پذیرش آرکتیک',
      subtitle: 'بدنه سفید مات مینیمال با پخ‌های ظریف و نورپردازی سفید خنثی',
    },
    'royal-facet': {
      name: 'رویال فست',
      subtitle: 'ترکیب مشکی مات و برنز خش‌دار با ساختار کریستالی چندلایه و نور تاج',
    },
    'titanium-edge': {
      name: 'تیتانیوم اج',
      subtitle: 'صفحات فلزی برس‌خورده با خطوط تیز پخ‌دار و نور مخفی سرد',
    },
    'dynamic-wave': {
      name: 'موج پویا',
      subtitle: 'وجوه موج‌دار متناوب با نورپردازی خطی در شیار بین پنل‌ها',
    },
    'wood-fusion': {
      name: 'تلفیق چوب و فلز',
      subtitle: 'بدنه فلزی مشکی مات در کنار بال‌های چوب بلوط طبیعی و نور گرم',
    },
    'compact-studio': {
      name: 'استودیو کامپکت',
      subtitle: 'کانتر اوریگامی جمع‌وجور و نامتقارن ویژه فضاهای بوتیک و مدرن',
    },
    'grand-corporate': {
      name: 'لابی سازمانی بزرگ',
      subtitle: 'پیشخوان عریض لابی با پیشخوان بالایی و وجوه طلایی برس‌خورده',
    },
    'retail-vertex': {
      name: 'رتیل ورتکس',
      subtitle: 'صندوق فروشگاهی گرافیتی تیره با وجه مرکزی مسی-طلایی برجسته',
    },
    'cafe-geometry': {
      name: 'کافه هندسی',
      subtitle: 'صفحه چوب تیره اسپرسو و بدنه برنزی تاشو همراه با طاقچه کیف',
    },
    'diamond-display': {
      name: 'ویترین الماس',
      subtitle: 'کانتر نمایش فروشگاهی با رویه شیشه دودی سکوریت و محفظه ویترین نورانی',
    },
    'info-point': {
      name: 'کیوسک اطلاعات',
      subtitle: 'کانتر اطلاع‌رسانی فشرده با طراحی دورنگ مشکی مات و وجه طلایی',
    },
    'executive-blade': {
      name: 'میز مدیریت بلید',
      subtitle: 'میز مدیریتی با فضای باز زیر پا بر روی پایه‌های تیغه‌ای فلز تاشو',
    },
    'industrial-workstation': {
      name: 'ایستگاه کاری صنعتی',
      subtitle: 'میز استودیویی فولاد گرافیتی با پایه‌های خرپایی ضربدری ماژولار',
    },
    'cyber-desk': {
      name: 'سایبر دسک',
      subtitle: 'میز مدرن مشکی مات با پایه‌های زاویه‌دار تیز و نور مخفی فیروزه‌ای',
    },
    'vertex-conference': {
      name: 'کنفرانس ورتکس',
      subtitle: 'میز کنفرانس ۳ متری هشت‌ضلعی بر روی دو پایه منشوری چندوجهی',
    },
    'prism-coffee': {
      name: 'جلومبلی منشوری',
      subtitle: 'میز پذیرایی کم‌ارتفاع چندوجهی از فلز برس‌خورده بر روی پایه فرورفته',
    },
    'hexa-side-table': {
      name: 'میز عسلی شش‌ضلعی',
      subtitle: 'صفحه شش‌ضلعی هندسی متوازن بر روی ستون مرکزی پخ‌خورده',
    },
    'polygon-dining': {
      name: 'ناهارخوری پلیگون',
      subtitle: 'میز ناهارخوری معماری با صفحه گردو دودی و پایه فولادی Vشکل دوتکه',
    },
    'sculpt-console': {
      name: 'کنسول مجسمه‌ای',
      subtitle: 'کنسول باریک گالری با صفحه مرمر بر روی نوار فلزی نامتقارن تاشو',
    },
  },
  facadePatterns: {
    zigzag: 'زیگزاگ',
    wave: 'موج‌دار',
    modular: 'ماژولار',
  },
};

const AR: TranslationSchema = {
  brandName: 'METAL SIGN',
  brandSubtitle: 'استوديو الأثاث المعدني المضلع ثلاثي الأبعاد',
  languageName: 'العربية',
  dirLabel: 'RTL',
  header: {
    renameProjectHint: 'انقر لإعادة تسمية المشروع',
    undo: 'تراجع',
    redo: 'إعادة',
    reset: 'إعادة ضبط',
    resetTitle: 'إعادة الضبط إلى الإعدادات الافتراضية',
    saved: 'المحفوظات',
    export: 'تصدير',
    requestQuote: 'طلب عرض سعر',
    language: 'اللغة',
  },
  workspace: {
    collapseConfig: 'طي لوحة الإعدادات',
    expandConfig: 'توسيع لوحة الإعدادات',
    collapseProps: 'طي لوحة الخصائص',
    expandProps: 'توسيع لوحة الخصائص',
    configureTab: 'الإعدادات',
    specsTab: 'المواصفات والقطع',
    configControlsDrawer: 'أدوات التصميم',
    propsDimsDrawer: 'الخصائص والأبعاد',
    closeDrawer: 'إغلاق اللوحة',
  },
  viewport: {
    orbitHint: 'تدوير: سحب · تكبير: تمرير · تحديد: نقر على اللوح',
    edit: 'تعديل',
    clearSelection: 'إلغاء التحديد',
    contextInterrupted: 'انقطع سياق العرض ثلاثي الأبعاد',
    contextSuspended: 'تم إيقاف سياق رسوميات WebGL مؤقتاً بواسطة المتصفح.',
    restoreScene: 'استعادة المشهد ثلاثي الأبعاد',
    dimW: 'العرض',
    dimH: 'الارتفاع',
    dimD: 'العمق',
  },
  toolbar: {
    perspective3D: 'ثلاثي',
    front: 'أمامي',
    side: 'جانبي',
    top: 'علوي',
    resetCamera: 'إعادة ضبط الكاميرا',
    persp: 'منظور',
    ortho: 'متعامد',
    toggleProjection: 'تبديل العرض المنظوري / المتعامد',
    grid: 'الشبكة',
    toggleGrid: 'إظهار أو إخفاء شبكة الأرضية',
    dims: 'الأبعاد',
    toggleDims: 'إظهار أو إخفاء الأبعاد ثلاثية الأبعاد',
    gallery: 'معرض',
    showroom: 'صالة عرض',
    toggleTheme: 'تغيير إضاءة الاستوديو',
    explode: 'تفكيك',
    toggleExplode: 'تبديل العرض المفكك للقطع',
  },
  sidebar: {
    configuration: 'التكوين الهندسي',
    facetsUnit: 'أوجه',
    panelsUnit: 'ألواح',
    gapUnit: 'فاصل',
    asymShort: 'لاتماثل',
    on: 'مفعل',
    off: 'متوقف',
    secPresets: '١. النماذج الجاهزة',
    secDimensions: '٢. الأبعاد العامة',
    secGeometry: '٣. الهندسة الرئيسية',
    secFrontPanels: '٤. الألواح الأمامية',
    secSidePanels: '٥. الألواح الجانبية',
    secCountertop: '٦. السطح العلوي',
    secMaterials: '٧. الخامات والألوان',
    secLighting: '٨. إضاءة LED',
    secAccessories: '٩. الملحقات',
    secFinishing: '١٠. تفاصيل التشطيب',
  },
  presetsPanel: {
    searchPlaceholder: 'ابحث في ٢٠ تصميماً جاهزاً...',
    clearSearch: 'مسح البحث',
    all: 'الكل',
    reception: 'استقبال',
    retail: 'تجزئة',
    desk: 'مكاتب',
    table: 'طاولات',
    showingCount: 'عرض {shown} من أصل {total} تصميماً',
    clickToLoad: 'انقر للتحميل في العرض ثلاثي الأبعاد',
    noMatches: 'لا توجد تصاميم مطابقة لـ "{query}".',
    active: 'نشط',
    select: 'اختيار',
  },
  dimensionsPanel: {
    width: 'العرض الإجمالي',
    height: 'الارتفاع الإجمالي',
    depth: 'العمق الإجمالي',
    baseHeight: 'ارتفاع القاعدة السفلية',
  },
  geometryPanel: {
    foldTessellation: 'تقسيم الطيات الهندسية',
    origamiPlanes: 'ألواح أوريغامي',
    crystallineFacets: 'أوجه بلورية',
    facadePattern: 'نمط الواجهة',
    zigzag: 'متعرج',
    wave: 'متموج',
    modular: 'معياري',
    asymmetry: 'اللاتماثل المعماري',
    frontRake: 'زاوية ميل الواجهة',
    cornerBevel: 'شدة شطف الحواف',
  },
  frontPanelsPanel: {
    facetCount: 'عدد الأوجه الأمامية',
    foldAngle: 'زاوية طي الأوجه',
    reliefDepth: 'عمق بروز اللوح',
    selectIndividual: 'تحديد لوح منفرد',
    clearCustom: 'مسح {count} تخصيص',
  },
  sidePanelsPanel: {
    wingProfile: 'شكل الجناح الجانبي',
    wingAngle: 'زاوية الجناح الجانبي',
    shapes: {
      faceted: 'مضلع',
      angular: 'زاوي',
      tapered: 'مستدق',
      vertical: 'عمودي',
      open: 'مفتوح',
    },
  },
  countertopPanel: {
    topProfile: 'مقطع السطح العلوي',
    slabThickness: 'سماكة اللوح',
    frontOverhang: 'البروز الأمامي',
    profiles: {
      chamfered: 'مشطوف',
      straight: 'مستقيم',
      polygonal: 'مضلع',
      hexagonal: 'سداسي',
      octagonal: 'ثماني',
    },
  },
  materialsPanel: {
    targetComponent: 'الجزء المستهدف',
    targets: {
      primaryFacade: 'الواجهة الرئيسية',
      accentFacade: 'الأوجه المميزة',
      countertop: 'السطح العلوي',
      sidePanels: 'الأجنحة الجانبية',
      base: 'القاعدة السفلية',
      core: 'الهيكل الداخلي',
    },
    accentDistribution: 'توزيع اللون المميز',
    accentNone: 'بدون',
    accentHero: 'مركزي',
    accentAlt: 'متناوب',
    accentCluster: 'عنقودي',
    anchorPanel: 'رقم اللوح المرجعي',
    materialLibrary: 'مكتبة الخامات',
    surfaceColor: 'لون السطح',
    metallic: 'المعدنية',
    roughness: 'الخشونة',
    reflectivity: 'الانعكاس',
    surfaceTexture: 'ملمس السطح',
    textures: {
      none: 'أملس',
      'brushed-metal': 'معدن مصقول',
      'powder-coat': 'طلاء مطفي',
      'wood-grain': 'عروق خشب',
      'marble-vein': 'عروق رخام',
    },
  },
  lightingPanel: {
    integratedLed: 'شريط إضاءة LED مدمج',
    ledPlacement: 'موضع إضاءة LED',
    positions: {
      'under-base': 'أسفل القاعدة',
      'under-counter': 'أسفل السطح',
      'base-and-counter': 'القاعدة والسطح',
      'panel-seams': 'فواصل الألواح',
    },
    colorTemp: 'درجة حرارة اللون',
    warmWhite: 'دافئ 3000K',
    neutralWhite: 'محايد 4000K',
    coolWhite: 'بارد 6000K',
    rgbColor: 'لون الإضاءة RGB',
    intensity: 'شدة الإضاءة',
    stripWidth: 'عرض شريط الإضاءة',
  },
  accessoriesPanel: {
    transactionRiser: 'رف معاملات علوي',
    transactionRiserHint: 'بروز علوي مرتفع للزوار',
    riserElevation: 'ارتفاع الرف العلوي',
    bagShelf: 'حافة حقائب الزوار',
    bagShelfHint: 'رف فولاذي أمامي بارز',
    displayVitrine: 'حوض عرض زجاجي',
    displayVitrineHint: 'صينية عرض مدمجة تحت الزجاج',
    storagePedestal: 'وحدة أدراج الموظفين',
    storagePedestalHint: 'خزانة فولاذية بـ ٣ أدراج',
    cableGrommet: 'ممر كابلات مؤكسد',
    cableGrommetHint: 'مخرج طاقة وبيانات مستوٍ',
  },
  finishingPanel: {
    seamGap: 'فجوة الفاصل بين الألواح',
    shadowTrim: 'بطانة ظل الفواصل الغائرة',
    levelingFeet: 'أرجل تسوية ميكانيكية',
    chamferPolish: 'طلاء لامع للحواف المشطوفة',
  },
  propertiesSidebar: {
    title: 'الخصائص والمواصفات',
    selectedComponent: 'الجزء المحدد',
    clearSelection: 'إلغاء التحديد',
    panelZOffset: 'إزاحة عمق اللوح',
    panelPitchTilt: 'ميلان اللوح العمودي',
    resetPanelOverride: 'إعادة ضبط اللوح',
    assignSurfaceMaterial: 'تعيين خامة السطح',
    customTint: 'لون مخصص',
    customFinish: 'تشطيب مخصص',
    emptySelectionHint:
      'انقر على أي لوح مضلع أو سطح علوي أو جناح جانبي أو قاعدة في المشهد ثلاثي الأبعاد لفحصه وتخصيصه بشكل منفرد.',
    overallEnvelope: 'الأبعاد الخارجية الإجمالية',
    width: 'العرض',
    height: 'الارتفاع',
    depth: 'العمق',
    facadeClearHeight: 'الارتفاع الصافي للواجهة',
    estWeight: 'الوزن التقديري',
    countertopAndBase: 'السطح العلوي والقاعدة',
    countertopSpan: 'مساحة السطح العلوي',
    slabThickness: 'سماكة السطح',
    basePlinth: 'القاعدة السفلية',
    plinthHeight: 'ارتفاع القاعدة',
    totalFacetArea: 'المساحة الكلية للأوجه',
    materialSchedule: 'جدول الخامات',
    primary: 'الأساسية',
    accent: 'المميزة',
    countertop: 'السطح العلوي',
    ledStrip: 'شريط LED',
    disabled: 'معطل',
    panelSchedule: 'جدول الألواح المضلعة',
    pcs: 'قطعة',
    accentBadge: 'مميز',
  },
  parts: {
    frontFacetPrefix: 'الوجه الأمامي F-',
    countertopSlab: 'السطح العلوي',
    leftWing: 'الجناح الجانبي الأيسر',
    rightWing: 'الجناح الجانبي الأيمن',
    basePlinth: 'القاعدة الإنشائية',
    innerCarcass: 'الهيكل الداخلي',
  },
  categories: {
    'reception-desk': 'كونتر استقبال',
    'office-counter': 'كونتر مكتبي',
    'retail-counter': 'كونتر مبيعات',
    'office-desk': 'مكتب عمل',
    'polygonal-table': 'طاولة مضلعة',
    custom: 'تصميم مخصص',
  },
  units: {
    cm: 'سم',
    mm: 'مم',
    kg: 'كغ',
    m2: 'م²',
    deg: '°',
  },
  savedModal: {
    title: 'التصاميم المحفوظة وملفات المشاريع',
    subtitle: 'احفظ محلياً في المتصفح، أو انسخ التصاميم، أو استورد ملف JSON.',
    close: 'إغلاق المحفوظات',
    saveAs: 'حفظ التصميم الحالي باسم',
    projectNamePlaceholder: 'اسم المشروع...',
    saveBtn: 'حفظ التصميم',
    savedToast: 'تم حفظ "{name}" محلياً.',
    emptyState:
      'لا توجد تصاميم محفوظة بعد. احفظ إعداداتك الحالية أعلاه لبناء مكتبتك.',
    facetsLabel: 'أوجه',
    load: 'تحميل',
    duplicate: 'تكرار التصميم',
    delete: 'حذف التصميم',
    importJson: 'استيراد JSON',
    invalidJson: 'ملف JSON غير صالح.',
  },
  exportModal: {
    title: 'تصدير التصميم والمواصفات الفنية',
    subtitle: 'قم بتنزيل صورة PNG ثلاثية الأبعاد، أو مخطط JSON، أو طباعة ورقة المواصفات.',
    close: 'إغلاق نافذة التصدير',
    previewUnavailable: 'لقطة المعاينة ثلاثية الأبعاد غير متاحة',
    specSubtitle: 'المواصفات الهندسية والمعمارية',
    frontFacets: 'الأوجه الأمامية',
    panelsWord: 'ألواح',
    primaryFinish: 'التشطيب الأساسي',
    accentFinish: 'التشطيب المميز',
    countertop: 'السطح العلوي',
    ledIllumination: 'إضاءة LED',
    none: 'لا يوجد',
    estWeight: 'الوزن التقديري للتصنيع',
    printSpec: 'طباعة المواصفات',
    exportJson: 'تصدير JSON',
    downloadPng: 'تنزيل PNG',
  },
  quoteModal: {
    title: 'طلب عرض سعر تصنيع',
    subtitle: 'راجع مواصفات القطعة المضلعة المخصصة وأرسلها للتسعير الهندسي.',
    close: 'إغلاق نافذة عرض السعر',
    preparedTitle: 'تم إعداد طلب عرض السعر',
    preparedTextA: 'تم تسجيل مواصفات التصميم لمشروع',
    preparedTextB: 'تحت الرقم المرجعي',
    preparedTextC:
      'سيقوم فريق التصنيع في Metal Sign بمراجعة التفاصيل الفنية والرد بعرض سعر مخصص.',
    returnBtn: 'العودة إلى المصمم',
    previewCaptured: 'تم التقاط المعاينة ثلاثية الأبعاد',
    dimensionsLabel: 'الأبعاد (عرض×ارتفاع×عمق)',
    panelConfigLabel: 'تكوين الألواح',
    foldWord: 'طي',
    sidesWord: 'الجوانب',
    primaryMaterial: 'الخامة الأساسية',
    accentMaterial: 'الخامة المميزة',
    countertop: 'السطح العلوي',
    ledLighting: 'إضاءة LED',
    disabled: 'معطلة',
    accessoriesTrim: 'الملحقات والتفاصيل',
    standardShell: 'هيكل قياسي',
    customerName: 'اسم العميل *',
    customerPlaceholder: 'أحمد المنصور',
    company: 'المكتب / الشركة (اختياري)',
    companyPlaceholder: 'مجموعة المنصور المعمارية',
    phone: 'رقم الهاتف *',
    phonePlaceholder: '+971 50 000 0000',
    email: 'البريد الإلكتروني *',
    emailPlaceholder: 'info@studio.com',
    notes: 'ملاحظات إضافية ومتطلبات الموقع',
    notesPlaceholder: 'تفاصيل التوصيل، فتحات الكابلات، الجدول الزمني، أو عينات الخامات...',
    validationError: 'يرجى إدخال الاسم والبريد الإلكتروني ورقم الهاتف.',
    cancel: 'إلغاء',
    submit: 'إرسال طلب التسعير',
    submitting: 'جارٍ الإرسال...',
    riserItem: 'رف معاملات علوي (+{h} سم)',
    grommetItem: 'ممر كابلات مؤكسد',
    bagShelfItem: 'حافة حقائب الزوار',
    pedestalItem: 'وحدة أدراج بـ ٣ طبقات',
  },
  materials: {
    'matte-black-metal': 'فولاذ أسود مطفي',
    'graphite-metal': 'فولاذ غرافيت داكن',
    'matte-white-metal': 'فولاذ أبيض مطفي',
    'brushed-stainless': 'ستانلس ستيل مصقول',
    'brushed-gold': 'ذهبي شامبانيا مصقول',
    'bronze-metal': 'برونز معماري',
    'anodized-aluminum': 'ألمنيوم مؤكسد رمادي',
    'dark-wood': 'قشرة جوز مدخن',
    'natural-wood': 'بلوط أبيض طبيعي',
    marble: 'رخام نيرو / ترافرتين',
    'tempered-glass': 'زجاج مقوى مدخن',
  },
  presets: {
    'obsidian-reception': {
      name: 'استقبال أوبسيديان',
      subtitle: 'فولاذ أسود مطفي بأوجه مثلثة غير متماثلة عميقة وإضاءة أرضية دافئة',
    },
    'arctic-reception': {
      name: 'استقبال أركتيك',
      subtitle: 'واجهة بيضاء مطفية نظيفة مع حواف مشطوفة دقيقة وإضاءة بيضاء محايدة',
    },
    'royal-facet': {
      name: 'رويال فاسيت',
      subtitle: 'أسود مطفي مع برونز مصقول بواجهة بلورية متعددة الطبقات وإضاءة تاج دافئة',
    },
    'titanium-edge': {
      name: 'تيتانيوم إيدج',
      subtitle: 'ألواح معدنية مصقولة بزوايا حادة ومقطع مشطوف مع إضاءة باردة',
    },
    'dynamic-wave': {
      name: 'الموجة الديناميكية',
      subtitle: 'أوجه متموجة متناوبة الارتفاع مع إضاءة خلفية بين فواصل الألواح',
    },
    'wood-fusion': {
      name: 'اندماج الخشب والمعدن',
      subtitle: 'هيكل معدني أسود مطفي مقترن بأجنحة خشب البلوط الطبيعي وإضاءة دافئة',
    },
    'compact-studio': {
      name: 'استوديو مدمج',
      subtitle: 'كونتر أوريغامي موفر للمساحة غير متماثل مصمم للاستوديوهات الحديثة',
    },
    'grand-corporate': {
      name: 'استقبال الشركات الكبير',
      subtitle: 'كونتر ردهة عريض مع رف معاملات علوي وتطعيمات ذهبية مصقولة',
    },
    'retail-vertex': {
      name: 'ريتيل فيرتكس',
      subtitle: 'كونتر مبيعات غرافيت داكن مع وجه مركزي نحاسي ذهبي عالي التباين',
    },
    'cafe-geometry': {
      name: 'هندسة المقهى',
      subtitle: 'سطح خشب داكن وهيكل خدمة برونزي مطوي مع رف أمامي للحقائب',
    },
    'diamond-display': {
      name: 'منصة عرض الماس',
      subtitle: 'واجهة عرض للبيع بالتجزئة مع سطح زجاجي مدخن وحوض عرض مضاء',
    },
    'info-point': {
      name: 'نقطة المعلومات',
      subtitle: 'كونتر استعلامات مدمج ثنائي اللون بالأسود المطفي مع وجه ذهبي مميز',
    },
    'executive-blade': {
      name: 'المكتب التنفيذي بليد',
      subtitle: 'مكتب تنفيذي بمساحة أرجل مفتوحة على دعامات فولاذية مطوية مائلة',
    },
    'industrial-workstation': {
      name: 'محطة عمل صناعية',
      subtitle: 'مكتب استوديو من الفولاذ الغرافيتي بأرجل هيكلية قطرية معيارية',
    },
    'cyber-desk': {
      name: 'مكتب سايبر',
      subtitle: 'مكتب عمل مستقبلي أسود مطفي بأرجل زاوية حادة وإضاءة سماوية باردة',
    },
    'vertex-conference': {
      name: 'طاولة اجتماعات فيرتكس',
      subtitle: 'طاولة مؤتمرات ثمانية بطول ٣ أمتار فوق ركيزتين معدنيتين مضلعتين',
    },
    'prism-coffee': {
      name: 'طاولة قهوة بريزم',
      subtitle: 'طاولة ضيافة منخفضة مضلعة من المعدن المصقول فوق قاعدة غائرة',
    },
    'hexa-side-table': {
      name: 'طاولة جانبية سداسية',
      subtitle: 'سطح سداسي هندسي مدمج متوازن فوق عمود معدني مشطوف',
    },
    'polygon-dining': {
      name: 'طاولة طعام بوليجون',
      subtitle: 'طاولة طعام معمارية تجمع بين خشب الجوز المدخن وقاعدة فولاذية بشكل V',
    },
    'sculpt-console': {
      name: 'كونسول منحوت',
      subtitle: 'كونسول معرض رفيع بسطح رخامي فوق شريط معدني مطوي غير متماثل',
    },
  },
  facadePatterns: {
    zigzag: 'متعرج',
    wave: 'متموج',
    modular: 'معياري',
  },
};

export const TRANSLATIONS: Record<AppLanguage, TranslationSchema> = {
  en: EN,
  fa: FA,
  ar: AR,
};
