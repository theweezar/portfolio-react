import type { ThemeFontSize } from "../../../context/templateTheme.types";

export type FontSizeTier = keyof ThemeFontSize;

/** Slider level 0-4; level 2 is the default (matches the original 22/18/14 sizes). */
export const FONT_SIZE_SCALE: Record<FontSizeTier, number[]> = {
  primary: [18, 20, 22, 24, 26],
  secondary: [14, 16, 18, 20, 22],
  tertiary: [10, 12, 14, 16, 18],
};

export function pxToLevel(tier: FontSizeTier, px: number): number {
  const scale = FONT_SIZE_SCALE[tier];
  const index = scale.indexOf(px);
  return index === -1 ? 2 : index;
}

export function levelToPx(tier: FontSizeTier, level: number): number {
  const scale = FONT_SIZE_SCALE[tier];
  return scale[Math.min(Math.max(level, 0), scale.length - 1)];
}
