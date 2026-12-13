import { FurnitureComponentId, FurnitureConfig } from './furniture';

export type AppLanguage = 'en' | 'fa' | 'ar';
export type DimensionUnit = 'cm' | 'mm';
export type CameraPreset = 'perspective' | 'front' | 'side' | 'top' | 'detail';
export type ProjectionMode = 'perspective' | 'orthographic';
export type StudioTheme = 'dark-gallery' | 'warm-showroom';

export type SidebarSectionId =
  | 'presets'
  | 'dimensions'
  | 'geometry'
  | 'front-panels'
  | 'side-panels'
  | 'countertop'
  | 'materials'
  | 'lighting'
  | 'accessories'
  | 'finishing';

export interface SavedDesign {
  id: string;
  name: string;
  updatedAt: string;
  category: FurnitureConfig['category'];
  config: FurnitureConfig;
}

export interface QuoteCustomerInfo {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
}

export interface QuoteSubmissionPayload {
  submittedAt: string;
  referenceCode: string;
  customer: QuoteCustomerInfo;
  config: FurnitureConfig;
  previewDataUrl: string | null;
}

export type SelectedPart = FurnitureComponentId | null;
