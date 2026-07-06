import { useState } from "react";
import resumeData from "../../data/resumeData.json";
import type { ResumeData } from "../../types/resume";
import { usePagination } from "../../hooks/usePagination";
import MeasureContainer from "./MeasureContainer";
import ResumeSection from "./ResumeSections";
import Page from "./Page";
import PrintControls from "./PrintControls";

const data = resumeData as unknown as ResumeData;

export default function Resume() {
  const { getRef, pages } = usePagination(data);
  const [hasBorder, setHasBorder] = useState(true);

  return (
    <div className="flex justify-center py-6 print:py-0">
      <MeasureContainer data={data} getRef={getRef} />
      <div>
        {pages.map((page, pageIdx) => (
          <Page key={pageIdx} hasBorder={hasBorder}>
            {page.map((block, blockIdx) => (
              <ResumeSection
                key={`${block.sectionId}-${blockIdx}`}
                sectionId={block.sectionId}
                data={data}
                itemIndices={block.itemIndices}
              />
            ))}
          </Page>
        ))}
      </div>
      <PrintControls hasBorder={hasBorder} onToggleBorder={() => setHasBorder((v) => !v)} />
    </div>
  );
}
