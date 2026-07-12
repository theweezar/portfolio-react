import { useState } from "react";
import resumeData from "../../data/resumeData.json";
import type { ResumeData } from "../../types/resume";
import { RESUME_LAYOUTS, type LayoutKey } from "./layouts/registry";
import Controller from "./controller/Controller";

const data = resumeData as unknown as ResumeData;

export default function Resume() {
  const [layoutKey, setLayoutKey] = useState<LayoutKey>("singleColumn");

  const ActiveLayout = RESUME_LAYOUTS[layoutKey].component;

  return (
    <>
      <ActiveLayout data={data} />
      <Controller layoutKey={layoutKey} onLayoutChange={setLayoutKey} />
    </>
  );
}
