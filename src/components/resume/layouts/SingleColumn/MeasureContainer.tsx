import type { PageConfig, ResumeData, SectionId } from "../../../../types/resume";
import ResumeSection from "./ResumeSections";

interface Props {
  data: ResumeData;
  page: PageConfig;
  sectionOrder: SectionId[];
  getRef: (sectionId: SectionId) => (el: HTMLElement | null) => void;
}

export default function MeasureContainer({ data, page, sectionOrder, getRef }: Props) {
  return (
    <div
      aria-hidden
      className="pointer-events-none invisible absolute left-0 top-0 -z-10 box-border"
      style={{ width: page.maxWidth, padding: `${page.paddingTop}px ${page.paddingBottom}px` }}
    >
      {sectionOrder.map((sectionId) => (
        <ResumeSection key={sectionId} ref={getRef(sectionId)} sectionId={sectionId} data={data} />
      ))}
    </div>
  );
}
