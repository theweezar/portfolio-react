import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  hasBorder: boolean;
  maxWidth: number;
  maxHeight: number;
  padding: number;
}

export default function Page({ children, hasBorder, maxWidth, maxHeight, padding }: Props) {
  return (
    <div
      className={`relative mx-auto box-border overflow-visible bg-paper print:break-after-page ${
        hasBorder ? "border-b border-cv-border print:border-b-0" : ""
      }`}
      style={{
        width: maxWidth,
        minHeight: maxHeight,
        padding,
      }}
    >
      {children}
    </div>
  );
}
