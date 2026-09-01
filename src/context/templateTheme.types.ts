export interface ThemeColor {
  primary: string;
  secondary: string;
  text: string;
}

export interface ThemeFontFamily {
  primary: string;
  secondary: string;
}

export interface ThemeFontSize {
  primary: number;
  secondary: number;
  tertiary: number;
}

export interface TemplateThemeState {
  pagePadding: number;
  sectionPadding: number;
  pageBorder: boolean;
  color: ThemeColor;
  fontFamily: ThemeFontFamily;
  fontSize: ThemeFontSize;
  lineHeight: number;
}

export type TemplateThemeAction =
  | { type: "UPDATE_THEME"; payload: Partial<Omit<TemplateThemeState, "color" | "fontFamily" | "fontSize">> }
  | { type: "UPDATE_COLOR"; payload: Partial<ThemeColor> }
  | { type: "UPDATE_FONT_FAMILY"; payload: Partial<ThemeFontFamily> }
  | { type: "UPDATE_FONT_SIZE"; payload: Partial<ThemeFontSize> }
  | { type: "RESET_THEME" };
