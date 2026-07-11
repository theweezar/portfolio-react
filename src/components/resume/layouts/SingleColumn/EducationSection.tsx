import { forwardRef } from "react";
import { useTemplateTheme } from "../../../../context/useTemplateTheme";
import type { EducationData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import { CalendarIcon } from "../../../icon";

interface Props {
  data: EducationData;
}

const EducationSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  const { theme } = useTemplateTheme();

  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="education">
      <SectionTitle>Education</SectionTitle>
      <div>
        {data.items.map((item, idx) => (
          <div key={idx}>
            <div
              className="mb-1 font-bold"
              style={{ color: theme.secondaryColor, fontFamily: theme.primaryFontFamily, fontSize: theme.fontSizes.secondary }}
            >
              {item.major}
            </div>
            <div
              className="mb-1 font-bold"
              style={{ color: theme.secondaryColor, fontFamily: theme.primaryFontFamily, fontSize: theme.fontSizes.secondary }}
            >
              {item.school}
            </div>
            <div
              className="flex items-center font-bold"
              style={{ color: theme.textColor, fontSize: theme.fontSizes.tertiary }}
            >
              <span className="mr-1 translate-y-px">
                <CalendarIcon width={14} height={14} />
              </span>
              <span className="translate-y-[2px]" style={{ fontFamily: theme.secondaryFontFamily }}>
                {item.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

EducationSection.displayName = "EducationSection";
export default EducationSection;
