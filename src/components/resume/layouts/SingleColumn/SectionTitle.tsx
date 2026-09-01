import type { ReactNode } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";

interface Props {
  children: ReactNode;
  theme: TemplateThemeState;
}

export default function SectionTitle({ children, theme }: Props) {
  return (
    <div
      className="section-title mb-4 border-b-[3px] pb-1 font-medium uppercase"
      style={{
        color: theme.color.primary,
        borderColor: theme.color.primary,
        fontFamily: theme.fontFamily.primary,
        fontSize: theme.fontSize.primary, lineHeight: theme.lineHeight,
      }}
    >
      {children}
    </div>
  );
}
