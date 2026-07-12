import type { ComponentType } from "react";
import type { ResumeLayoutProps } from "./types";
import SingleColumnLayout from "./SingleColumn/SingleColumnLayout";

export interface LayoutDefinition {
  label: string;
  description: string;
  component: ComponentType<ResumeLayoutProps>;
}

export const RESUME_LAYOUTS = {
  singleColumn: {
    label: "Single Column",
    description: "A single, continuously paginated column — classic resume layout.",
    component: SingleColumnLayout,
  },
} satisfies Record<string, LayoutDefinition>;

export type LayoutKey = keyof typeof RESUME_LAYOUTS;
