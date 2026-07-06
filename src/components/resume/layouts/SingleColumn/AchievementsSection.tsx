import { forwardRef } from "react";
import type { AchievementsData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

interface Props {
  data: AchievementsData;
}

const AchievementsSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  return (
    <section ref={ref} className="mb-8" id="achievements">
      <SectionTitle>Achievements</SectionTitle>
      <div className="flex flex-row flex-wrap">
        {data.columns.map((column, colIdx) => (
          <div key={colIdx} className={`flex-[0_0_50%] max-w-[50%] ${colIdx === 0 ? "pr-3" : "pl-3"}`}>
            {column.map((item, idx) => (
              <div key={idx}>
                <div className="flex">
                  <div className="flex-[0_0_45px] max-w-[45px]">
                    <i className="icon resume-icon-139-free-diamond-01 text-[30px] text-accent" />
                  </div>
                  <div className="font-inter">
                    <p className="m-0 mb-1.5 text-base font-bold text-ink">{item.label}</p>
                    <p className="m-0 min-h-[55px] text-sm font-medium text-cv-text">{item.desc}</p>
                  </div>
                </div>
                {idx !== column.length - 1 && <Divider className="my-4" />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
});

AchievementsSection.displayName = "AchievementsSection";
export default AchievementsSection;
