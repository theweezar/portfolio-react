import type { ReactNode } from "react";
import { cn } from "@/shadcn/lib/utils";

export interface PageConfig {
  maxWidth: number;
  maxHeight: number;
  padding: number;
  pageBorder: boolean;
}

interface Props {
  children: ReactNode;
  pageConfig: PageConfig;
}

export default function Page({ children, pageConfig }: Props) {
  const { maxWidth, maxHeight, padding, pageBorder } = pageConfig;

  return (
    <div
      className={cn(
        "page relative mx-auto box-border overflow-visible bg-paper print:break-after-page",
        pageBorder && "border-1 border-solid"
      )}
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
