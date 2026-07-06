import type { ResumeData } from "../../types/resume";
import ResumeSection from "./ResumeSections";
import { SECTION_ORDER, type SectionId } from "./sectionConstants";

interface Props {
  data: ResumeData;
  getRef: (sectionId: SectionId) => (el: HTMLElement | null) => void;
}

export default function MeasureContainer({ data, getRef }: Props) {
  return (
    <div
      aria-hidden
      className="pointer-events-none invisible absolute left-0 top-0 -z-10 box-border w-[940px] p-[60px]"
    >
      {SECTION_ORDER.map((sectionId) => (
        <ResumeSection key={sectionId} ref={getRef(sectionId)} sectionId={sectionId} data={data} />
      ))}
    </div>
  );
}
