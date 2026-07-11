export interface FontSizes {
  primary: number;
  secondary: number;
  tertiary: number;
}

export interface TemplateThemeState {
  pagePadding: number;
  sectionPadding: number;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  primaryFontFamily: string;
  secondaryFontFamily: string;
  fontSizes: FontSizes;
}

export type TemplateThemeAction =
  | { type: "UPDATE_THEME"; payload: Partial<Omit<TemplateThemeState, "fontSizes">> }
  | { type: "UPDATE_FONT_SIZES"; payload: Partial<FontSizes> }
  | { type: "RESET_THEME" };
