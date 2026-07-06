import { usePagination } from "../../../../hooks/usePagination";
import type { ResumeLayoutProps } from "../types";
import MeasureContainer from "./MeasureContainer";
import ResumeSection from "./ResumeSections";
import Page from "./Page";

export default function SingleColumnLayout({ data, config, hasBorder }: ResumeLayoutProps) {
  const { getRef, pages } = usePagination(config, data);

  return (
    <div className="flex justify-center py-6 print:py-0">
      <MeasureContainer data={data} page={config.page} sectionOrder={config.sectionOrder} getRef={getRef} />
      <div>
        {pages.map((page, pageIdx) => (
          <Page key={pageIdx} hasBorder={hasBorder} page={config.page}>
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
    </div>
  );
}
