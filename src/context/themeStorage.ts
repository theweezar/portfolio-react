import type { TemplateThemeState } from "./templateTheme.types";

const THEME_STORAGE_KEY = "portfolio-resume-theme";

export function loadStoredTheme(defaults: TemplateThemeState): TemplateThemeState {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<TemplateThemeState>;
    return {
      ...defaults,
      ...parsed,
      color: { ...defaults.color, ...parsed.color },
      fontFamily: { ...defaults.fontFamily, ...parsed.fontFamily },
      fontSize: { ...defaults.fontSize, ...parsed.fontSize },
    };
  } catch {
    return defaults;
  }
}

export function saveThemeToStorage(theme: TemplateThemeState) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // storage unavailable (private mode, quota, etc.) — ignore
  }
}
