import { useReducer, type ReactNode } from "react";
import singleColumnConfig from "../components/resume/layouts/SingleColumn/config.json";
import { TemplateThemeContext } from "./templateThemeContextObject";
import type { TemplateThemeAction, TemplateThemeState } from "./templateTheme.types";

const INITIAL_THEME: TemplateThemeState = {
  pagePadding: singleColumnConfig.page.padding,
  sectionPadding: singleColumnConfig.page.sectionPadding,
  primaryColor: "#19273c",
  secondaryColor: "#c4881c",
  textColor: "#3e3e3e",
  primaryFontFamily: "Rubik, sans-serif",
  secondaryFontFamily: "Inter, sans-serif",
  fontSizes: {
    primary: 22,
    secondary: 18,
    tertiary: 14,
  },
};

function themeReducer(state: TemplateThemeState, action: TemplateThemeAction): TemplateThemeState {
  switch (action.type) {
    case "UPDATE_THEME":
      return { ...state, ...action.payload };
    case "UPDATE_FONT_SIZES":
      return { ...state, fontSizes: { ...state.fontSizes, ...action.payload } };
    case "RESET_THEME":
      return INITIAL_THEME;
    default:
      return state;
  }
}

export function TemplateThemeProvider({ children }: { children: ReactNode }) {
  const [theme, dispatch] = useReducer(themeReducer, INITIAL_THEME);
  return <TemplateThemeContext.Provider value={{ theme, dispatch }}>{children}</TemplateThemeContext.Provider>;
}
