import type { ReactNode } from "react";
import { useTemplateTheme } from "../../../../context/useTemplateTheme";

interface Props {
  children: ReactNode;
}

export default function SectionTitle({ children }: Props) {
  const { theme } = useTemplateTheme();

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
