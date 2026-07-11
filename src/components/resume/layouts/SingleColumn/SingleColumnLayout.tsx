import { usePagination } from "../../../../hooks/usePagination";
import { useTemplateTheme } from "../../../../context/useTemplateTheme";
import type { ResumeLayoutProps } from "../types";
import type { LayoutConfig } from "../layoutConfig";
import rawLayoutConfig from "./config.json";
import MeasureContainer from "./MeasureContainer";
import ResumeSection from "./ResumeSections";
import Page from "./Page";
import { useMemo } from "react";

const layoutConfig = rawLayoutConfig as LayoutConfig;

export default function SingleColumnLayout({ data, hasBorder }: ResumeLayoutProps) {
  const { theme } = useTemplateTheme();
  const paginationConfig = useMemo(
    () => ({
      maxHeight: layoutConfig.page.maxHeight,
      padding: theme.pagePadding,
      itemDividerHeight: layoutConfig.itemDividerHeight,
      sections: layoutConfig.sections,
    }),
    [theme]
  );

  const { getRef, pages } = usePagination(
    paginationConfig,
    data,
  );

  return (
    <div className="flex justify-center print:py-0 leading-[1.25]">
      <MeasureContainer
        data={data}
        maxWidth={layoutConfig.page.maxWidth}
        padding={theme.pagePadding}
        sectionOrder={layoutConfig.sections.filter((section) => section.active).map((section) => section.name)}
        getRef={getRef}
      />
      <div>
        {pages.map((page, pageIdx) => (
          <Page
            key={pageIdx}
            hasBorder={hasBorder}
            maxWidth={layoutConfig.page.maxWidth}
            maxHeight={layoutConfig.page.maxHeight}
            padding={theme.pagePadding}
          >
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
