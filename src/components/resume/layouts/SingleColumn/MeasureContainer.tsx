import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { ResumeData, SectionId } from "../../../../types/resume";
import ResumeSection from "./ResumeSections";

interface Props {
  data: ResumeData;
  maxWidth: number;
  padding: number;
  theme: TemplateThemeState;
  sectionOrder: SectionId[];
  getRef: (sectionId: SectionId) => (el: HTMLElement | null) => void;
}

export default function MeasureContainer({ data, maxWidth, padding, theme, sectionOrder, getRef }: Props) {
  return (
    <div
      aria-hidden
      className="pointer-events-none invisible absolute left-0 top-0 -z-10 box-border"
      style={{ width: maxWidth, padding }}
    >
      {sectionOrder.map((sectionId) => (
        <ResumeSection key={sectionId} ref={getRef(sectionId)} sectionId={sectionId} data={data} theme={theme} />
      ))}
    </div>
  );
}
