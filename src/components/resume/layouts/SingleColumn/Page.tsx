import type { ReactNode } from "react";
import type { PageConfig } from "../../../../types/resume";

interface Props {
  children: ReactNode;
  hasBorder: boolean;
  page: PageConfig;
}

export default function Page({ children, hasBorder, page }: Props) {
  return (
    <div
      className={`relative mx-auto box-border overflow-visible bg-paper print:break-after-page ${
        hasBorder ? "border-b border-cv-border print:border-b-0" : ""
      }`}
      style={{
        width: page.maxWidth,
        minHeight: page.maxHeight,
        padding: `${page.paddingTop}px ${page.paddingBottom}px`,
      }}
    >
      {children}
    </div>
  );
}
