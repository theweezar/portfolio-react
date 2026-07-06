import { useState } from "react";
import resumeData from "../../data/resumeData.json";
import type { ResumeFile } from "../../types/resume";
import { RESUME_LAYOUTS, type LayoutKey } from "./layouts/registry";
import LayoutSwitcher from "./LayoutSwitcher";
import PrintControls from "./PrintControls";

const { config, ...data } = resumeData as unknown as ResumeFile;

export default function Resume() {
  const [layoutKey, setLayoutKey] = useState<LayoutKey>("singleColumn");
  const [hasBorder, setHasBorder] = useState(true);

  const ActiveLayout = RESUME_LAYOUTS[layoutKey].component;

  return (
    <>
      <ActiveLayout data={data} config={config} hasBorder={hasBorder} />
      <PrintControls hasBorder={hasBorder} onToggleBorder={() => setHasBorder((v) => !v)} />
      <LayoutSwitcher value={layoutKey} onChange={setLayoutKey} />
    </>
  );
}
