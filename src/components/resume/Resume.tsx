import { useState } from "react";
import resumeData from "../../data/resumeData.json";
import type { ResumeData } from "../../types/resume";
import { RESUME_LAYOUTS, type LayoutKey } from "./layouts/registry";
import LayoutSwitcher from "./LayoutSwitcher";
import PrintControls from "./PrintControls";

const data = resumeData as unknown as ResumeData;

export default function Resume() {
  const [layoutKey, setLayoutKey] = useState<LayoutKey>("singleColumn");
  const [hasBorder, setHasBorder] = useState(true);

  const ActiveLayout = RESUME_LAYOUTS[layoutKey].component;

  return (
    <>
      <ActiveLayout data={data} hasBorder={hasBorder} />
      <PrintControls hasBorder={hasBorder} onToggleBorder={() => setHasBorder((v) => !v)} />
      <LayoutSwitcher value={layoutKey} onChange={setLayoutKey} />
    </>
  );
}
