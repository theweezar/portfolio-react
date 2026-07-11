import type { SectionId } from "../../../types/resume";

export interface LayoutPageConfig {
  maxWidth: number;
  maxHeight: number;
  padding: number;
  sectionPadding: number;
}

export interface SectionConfigEntry {
  name: SectionId;
  noBreak: boolean;
  active: boolean;
}

export interface LayoutConfig {
  page: LayoutPageConfig;
  itemDividerHeight: number;
  sections: SectionConfigEntry[];
}
