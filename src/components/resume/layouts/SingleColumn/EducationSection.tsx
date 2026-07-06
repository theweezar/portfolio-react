import { forwardRef } from "react";
import calendarIcon from "../../../../assets/icons/calendar.svg";
import type { EducationData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";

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
            <div className="mb-1 font-rubik text-lg font-bold text-ink">{item.major}</div>
            <div className="mb-1 font-inter text-base font-bold text-accent">{item.school}</div>
            <div className="flex items-center text-sm font-bold text-cv-text">
              <span className="mr-1 translate-y-px">
                <img src={calendarIcon} alt="" />
              </span>
              <span className="font-inter">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

EducationSection.displayName = "EducationSection";
export default EducationSection;
