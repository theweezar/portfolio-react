import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  maxWidth: number;
  maxHeight: number;
  padding: number;
}

export default function Page({ children, maxWidth, maxHeight, padding }: Props) {
  return (
    <div
      className="relative mx-auto box-border overflow-visible bg-paper print:break-after-page border-1 border-solid"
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
