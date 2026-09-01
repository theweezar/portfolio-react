import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { EducationData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import { FontAWSIcon } from "./FontAWSIcon";

interface Props {
  data: EducationData;
  theme: TemplateThemeState;
}

const EducationSection = forwardRef<HTMLElement, Props>(({ data, theme }, ref) => {
  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="education">
      <SectionTitle theme={theme}>Education</SectionTitle>
      <div>
        {data.items.map((item, idx) => (
          <div key={idx}>
            <div
              className="mb-1 font-bold"
              style={{
                color: theme.color.primary,
                fontFamily: theme.fontFamily.primary,
                fontSize: theme.fontSize.secondary,
                lineHeight: theme.lineHeight,
              }}
            >
              {item.major}
            </div>
            <div
              className="mb-1 font-bold"
              style={{
                color: theme.color.secondary,
                fontFamily: theme.fontFamily.secondary,
                fontSize: theme.fontSize.secondary * 0.88,
                lineHeight: theme.lineHeight,
              }}
            >
              {item.school}
            </div>
            <div
              className="flex items-center font-bold"
              style={{ color: theme.color.text, fontSize: theme.fontSize.tertiary, lineHeight: theme.lineHeight, }}
            >
              <span className="mr-1 translate-y-px">
                <FontAWSIcon size={13} name="calendar" color={theme.color.text} />
              </span>
              <span className="translate-y-[1px]" style={{ fontFamily: theme.fontFamily.secondary }}>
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
