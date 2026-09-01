import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { AchievementsData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

interface Props {
  data: AchievementsData;
  theme: TemplateThemeState;
}

const AchievementsSection = forwardRef<HTMLElement, Props>(({ data, theme }, ref) => {
  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="achievements">
      <SectionTitle theme={theme}>Achievements</SectionTitle>
      <div className="flex flex-row flex-wrap">
        {data.columns.map((column, colIdx) => (
          <div key={colIdx} className={`flex-[0_0_50%] max-w-[50%] ${colIdx === 0 ? "pr-3" : "pl-3"}`}>
            {column.map((item, idx) => (
              <div key={idx}>
                <div className="flex">
                  <div className="flex-[0_0_45px] max-w-[45px]">
                    <i
                      className="icon resume-icon-139-free-diamond-01 text-[30px]"
                      style={{ color: theme.color.secondary }}
                    />
                  </div>
                  <div style={{ fontFamily: theme.fontFamily.secondary }}>
                    <p
                      className="m-0 mb-1.5 font-bold"
                      style={{
                        color: theme.color.primary,
                        fontSize: theme.fontSize.secondary * 0.88,
                        lineHeight: theme.lineHeight,
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="m-0 min-h-[55px] font-medium"
                      style={{
                        color: theme.color.text,
                        fontSize: theme.fontSize.tertiary,
                        lineHeight: theme.lineHeight,
                      }}
                    >
                      {item.desc}
                    </p>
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
