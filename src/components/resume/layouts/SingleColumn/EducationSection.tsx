import { forwardRef } from "react";
import type { EducationData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import { CalendarIcon } from "../../../icon";

interface Props {
  data: EducationData;
}

const EducationSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  return (
    <section ref={ref} className="mb-8" id="education">
      <SectionTitle>Education</SectionTitle>
      <div>
        {data.items.map((item, idx) => (
          <div key={idx}>
            <div className="mb-1 font-rubik text-lg font-bold text-ink leading-[18px]">{item.major}</div>
            <div className="mb-1 font-inter text-base font-bold text-accent">{item.school}</div>
            <div className="flex items-center text-sm font-bold text-cv-text">
              <span className="mr-1 translate-y-px">
                <CalendarIcon width={14} height={14} />
              </span>
              <span className="font-inter translate-y-[2px]">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

EducationSection.displayName = "EducationSection";
export default EducationSection;
