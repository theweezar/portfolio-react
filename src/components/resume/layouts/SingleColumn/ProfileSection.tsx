import { forwardRef } from "react";
import type { ProfileData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";

interface Props {
  data: ProfileData;
}

const ProfileSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  return (
    <section ref={ref} className="mb-8" id="profile">
      <SectionTitle>Profile</SectionTitle>
      <div className="font-inter">
        <ul className="mt-[10px] pl-[18px] text-cv-text list-disc">
          {data.items.map((item, idx) => (
            <li key={idx}>
              <p className="mt-0 mb-1 text-sm" dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

ProfileSection.displayName = "ProfileSection";
export default ProfileSection;
