import { forwardRef } from "react";
import { useTemplateTheme } from "../../../../context/useTemplateTheme";
import type { ProfileData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";

interface Props {
  data: ProfileData;
}

const ProfileSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  const { theme } = useTemplateTheme();

  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="profile">
      <SectionTitle>Profile</SectionTitle>
      <div style={{ fontFamily: theme.secondaryFontFamily }}>
        <ul className="mt-[10px] list-disc pl-[18px]" style={{ color: theme.textColor }}>
          {data.items.map((item, idx) => (
            <li key={idx}>
              <p
                className="mt-0 mb-1"
                style={{ fontSize: theme.fontSizes.tertiary }}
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
