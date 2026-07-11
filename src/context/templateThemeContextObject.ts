import { createContext, type Dispatch } from "react";
import type { TemplateThemeAction, TemplateThemeState } from "./templateTheme.types";

export interface TemplateThemeContextValue {
  theme: TemplateThemeState;
  dispatch: Dispatch<TemplateThemeAction>;
}

export const TemplateThemeContext = createContext<TemplateThemeContextValue | null>(null);
