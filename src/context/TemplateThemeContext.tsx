import { useReducer, type ReactNode } from "react";
import singleColumnConfig from "../components/resume/layouts/SingleColumn/config.json";
import { TemplateThemeContext } from "./templateThemeContextObject";
import { loadStoredTheme } from "./themeStorage";
import type { TemplateThemeAction, TemplateThemeState } from "./templateTheme.types";

const INITIAL_THEME: TemplateThemeState = {
  pagePadding: singleColumnConfig.page.padding,
  sectionPadding: singleColumnConfig.page.sectionPadding,
  pageBorder: true,
  color: {
    primary: "#19273c",
    secondary: "#c4881c",
    text: "#3e3e3e",
  },
  fontFamily: {
    primary: "Rubik, sans-serif",
    secondary: "Inter, sans-serif",
  },
  fontSize: {
    primary: 22,
    secondary: 18,
    tertiary: 14,
  },
  lineHeight: 1,
};

function themeReducer(state: TemplateThemeState, action: TemplateThemeAction): TemplateThemeState {
  switch (action.type) {
    case "UPDATE_THEME":
      return { ...state, ...action.payload };
    case "UPDATE_COLOR":
      return { ...state, color: { ...state.color, ...action.payload } };
    case "UPDATE_FONT_FAMILY":
      return { ...state, fontFamily: { ...state.fontFamily, ...action.payload } };
    case "UPDATE_FONT_SIZE":
      return { ...state, fontSize: { ...state.fontSize, ...action.payload } };
    case "RESET_THEME":
      return INITIAL_THEME;
    default:
      return state;
  }
}

export function TemplateThemeProvider({ children }: { children: ReactNode }) {
  const [theme, dispatch] = useReducer(themeReducer, INITIAL_THEME, loadStoredTheme);
  return <TemplateThemeContext.Provider value={{ theme, dispatch }}>{children}</TemplateThemeContext.Provider>;
}
