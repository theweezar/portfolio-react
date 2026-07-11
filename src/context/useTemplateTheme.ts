import { useContext } from "react";
import { TemplateThemeContext } from "./templateThemeContextObject";

export function useTemplateTheme() {
  const ctx = useContext(TemplateThemeContext);
  if (!ctx) {
    throw new Error("useTemplateTheme must be used within a TemplateThemeProvider");
  }
  return ctx;
}
