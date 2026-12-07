import { Button } from "@/shadcn/components/ui/button";
import { DrawerFooter } from "@/shadcn/components/ui/drawer";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/shadcn/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shadcn/components/ui/select";
import { Slider } from "@/shadcn/components/ui/slider";
import { useEffect } from "react";
import { useTemplateTheme } from "../../../context/useTemplateTheme";
import { saveThemeToStorage } from "../../../context/themeStorage";
import { COLOR_PALETTES, findPaletteId } from "./colorPalettes";
import { FONT_OPTIONS } from "./fontOptions";
import { levelToPx, pxToLevel, type FontSizeTier } from "./fontSizeScale";
import { levelToPx as lineHeightLevelToPx, pxToLevel as lineHeightPxToLevel } from "./lineHeightScale";
interface Props {
  onClose: () => void;
}

const FONT_SIZE_FIELDS: { tier: FontSizeTier; label: string }[] = [
  { tier: "primary", label: "Section title size" },
  { tier: "secondary", label: "Item title size" },
  { tier: "tertiary", label: "Item text size" },
];

function firstValue(value: number | readonly number[]): number {
  return Array.isArray(value) ? value[0] : (value as number);
}

export default function DesignPanel({ onClose }: Props) {
  const { theme, dispatch } = useTemplateTheme();
  const selectedPaletteId = findPaletteId(theme.color) ?? COLOR_PALETTES[0].id;

  useEffect(() => {
    saveThemeToStorage(theme);
  }, [theme]);

  const handleFontSizeChange = (tier: FontSizeTier) => (value: number | readonly number[]) => {
    dispatch({ type: "UPDATE_FONT_SIZE", payload: { [tier]: levelToPx(tier, firstValue(value)) } });
  };

  const handlePaletteChange = (paletteId: string | null) => {
    const palette = COLOR_PALETTES.find((item) => item.id === paletteId);
    if (!palette) return;
    dispatch({
      type: "UPDATE_COLOR",
      payload: { primary: palette.primary, secondary: palette.secondary, text: palette.text },
    });
  };

  const handleDownload = () => {
    const root = document.documentElement;
    // Hide the page border (transparent keeps layout unchanged), then print once it is painted.
    root.classList.add("hide-page-border");
    onClose();

    const restorePageBorder = () => {
      root.classList.remove("hide-page-border");
      window.removeEventListener("afterprint", restorePageBorder);
    };
    window.addEventListener("afterprint", restorePageBorder);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  return (
    <div className="flex flex-col gap-6 ">
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Layout</FieldLegend>
          <Field>
            <FieldLabel htmlFor="page-padding">Page padding — {theme.pagePadding}px</FieldLabel>
            <FieldContent>
              <Slider
                id="page-padding"
                min={15}
                max={75}
                step={15}
                value={[theme.pagePadding]}
                onValueChange={(value) =>
                  dispatch({ type: "UPDATE_THEME", payload: { pagePadding: firstValue(value) } })
                }
              />
            </FieldContent>
          </Field>
          <Field>
            <FieldLabel htmlFor="section-padding">Section padding — {theme.sectionPadding}px</FieldLabel>
            <FieldContent>
              <Slider
                id="section-padding"
                min={8}
                max={48}
                step={8}
                value={[theme.sectionPadding]}
                onValueChange={(value) =>
                  dispatch({ type: "UPDATE_THEME", payload: { sectionPadding: firstValue(value) } })
                }
              />
            </FieldContent>
          </Field>
        </FieldSet>

        <FieldSet>
          <FieldLegend>Typography</FieldLegend>
          <Field>
            <FieldLabel htmlFor="primary-font">Primary font</FieldLabel>
            <FieldDescription>Used for section and item titles/labels.</FieldDescription>
            <FieldContent>
              <Select
                value={theme.fontFamily.primary}
                onValueChange={(value) => {
                  if (value) dispatch({ type: "UPDATE_FONT_FAMILY", payload: { primary: value } });
                }}
              >
                <SelectTrigger id="primary-font" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((font) => (
                    <SelectItem key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                      {font.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldContent>
          </Field>
          <Field>
            <FieldLabel htmlFor="secondary-font">Secondary font</FieldLabel>
            <FieldDescription>Used for item text, description, and values.</FieldDescription>
            <FieldContent>
              <Select
                value={theme.fontFamily.secondary}
                onValueChange={(value) => {
                  if (value) dispatch({ type: "UPDATE_FONT_FAMILY", payload: { secondary: value } });
                }}
              >
                <SelectTrigger id="secondary-font" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((font) => (
                    <SelectItem key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                      {font.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldContent>
          </Field>
          {FONT_SIZE_FIELDS.map(({ tier, label }) => (
            <Field key={tier}>
              <FieldLabel htmlFor={`font-size-${tier}`}>
                {label} — {theme.fontSize[tier]}px
              </FieldLabel>
              <FieldContent>
                <Slider
                  id={`font-size-${tier}`}
                  min={0}
                  max={4}
                  step={1}
                  value={[pxToLevel(tier, theme.fontSize[tier])]}
                  onValueChange={handleFontSizeChange(tier)}
                />
              </FieldContent>
            </Field>
          ))}
          <Field>
            <FieldLabel htmlFor="line-height">Line height — {theme.lineHeight}</FieldLabel>
            <FieldContent>
              <Slider
                id="line-height"
                min={0}
                max={10}
                step={1}
                value={[lineHeightPxToLevel(theme.lineHeight)]}
                onValueChange={(value) =>
                  dispatch({ type: "UPDATE_THEME", payload: { lineHeight: lineHeightLevelToPx(firstValue(value)) } })
                }
              />
            </FieldContent>
          </Field>
        </FieldSet>

        <FieldSet>
          <FieldLegend>Colors</FieldLegend>
          <Field>
            <FieldLabel htmlFor="color-combo">Color combo</FieldLabel>
            <FieldDescription>Sets primary, secondary, and text colors together.</FieldDescription>
            <FieldContent>
              <Select value={selectedPaletteId} onValueChange={handlePaletteChange}>
                <SelectTrigger id="color-combo" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {COLOR_PALETTES.map((palette) => (
                    <SelectItem key={palette.id} value={palette.id}>
                      <span className="flex items-center gap-1.5">
                        <span
                          className="inline-block size-3 rounded-full"
                          style={{ backgroundColor: palette.primary }}
                        />
                        <span
                          className="inline-block size-3 rounded-full"
                          style={{ backgroundColor: palette.secondary }}
                        />
                        <span className="inline-block size-3 rounded-full" style={{ backgroundColor: palette.text }} />
                      </span>
                      {palette.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldContent>
          </Field>
        </FieldSet>
      </FieldGroup>

      <DrawerFooter className="p-0">
        <Button className="w-full" onClick={handleDownload}>
          Download CV
        </Button>
        <Button variant="outline" className="w-full" onClick={onClose}>
          Close
        </Button>
      </DrawerFooter>
    </div>
  );
}
