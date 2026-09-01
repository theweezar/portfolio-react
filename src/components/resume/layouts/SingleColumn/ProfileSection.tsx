import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { ProfileData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";

interface Props {
  data: ProfileData;
  theme: TemplateThemeState;
}

const ProfileSection = forwardRef<HTMLElement, Props>(({ data, theme }, ref) => {
  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="profile">
      <SectionTitle theme={theme}>Profile</SectionTitle>
      <div style={{ fontFamily: theme.fontFamily.secondary }}>
        <ul className="mt-[10px] list-disc pl-[18px]" style={{ color: theme.color.text }}>
          {data.items.map((item, idx) => (
            <li key={idx}>
              <p
                className="mt-0 mb-1"
                style={{ fontSize: theme.fontSize.tertiary, lineHeight: theme.lineHeight, }}
                dangerouslySetInnerHTML={{ __html: item }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

ProfileSection.displayName = "ProfileSection";
export default ProfileSection;
