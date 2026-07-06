import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  hasBorder: boolean;
}

export default function Page({ children, hasBorder }: Props) {
  return (
    <div
      className={`relative mx-auto box-border min-h-[1330px] w-[940px] overflow-visible bg-paper p-[60px] print:break-after-page ${
        hasBorder ? "border-b border-cv-border print:border-b-0" : ""
      }`}
    >
      {children}
    </div>
  );
}
