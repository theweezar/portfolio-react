export interface ColorPalette {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  text: string;
}

export const COLOR_PALETTES: ColorPalette[] = [
  { id: "ink-amber", name: "Ink & Amber", primary: "#19273c", secondary: "#c4881c", text: "#3e3e3e" },
  { id: "navy-teal", name: "Navy & Teal", primary: "#0f2a3f", secondary: "#0d9488", text: "#3f3f46" },
  { id: "charcoal-crimson", name: "Charcoal & Crimson", primary: "#1f2229", secondary: "#b91c1c", text: "#44403c" },
  { id: "forest-gold", name: "Forest & Gold", primary: "#1b3a2b", secondary: "#b8860b", text: "#3a3a3a" },
  { id: "slate-violet", name: "Slate & Violet", primary: "#1e293b", secondary: "#7c3aed", text: "#44444c" },
  { id: "midnight-rose", name: "Midnight & Rose", primary: "#111827", secondary: "#be185d", text: "#3f3f46" },
];

export function findPaletteId(color: { primary: string; secondary: string; text: string }): string | undefined {
  return COLOR_PALETTES.find(
    (palette) =>
      palette.primary === color.primary && palette.secondary === color.secondary && palette.text === color.text,
  )?.id;
}
