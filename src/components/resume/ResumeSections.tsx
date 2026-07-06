import { forwardRef } from "react";
import type { ResumeData } from "../../types/resume";
import type { SectionId } from "./sectionConstants";
import PersonalSection from "./PersonalSection";
import ProfileSection from "./ProfileSection";
import SkillsSection from "./SkillsSection";
import ExperienceSection from "./ExperienceSection";
import AchievementsSection from "./AchievementsSection";
import EducationSection from "./EducationSection";
import CertificationsSection from "./CertificationsSection";

interface Props {
  sectionId: SectionId;
  data: ResumeData;
  itemIndices?: number[];
}

const ResumeSection = forwardRef<HTMLElement, Props>(({ sectionId, data, itemIndices }, ref) => {
  switch (sectionId) {
    case "personal":
      return <PersonalSection ref={ref} data={data.personal} />;
    case "profile":
      return <ProfileSection ref={ref} data={data.profile} />;
    case "techSkills":
      return <SkillsSection ref={ref} id="techSkills" title="Technical Skills" data={data.techSkills} />;
    case "softSkills":
      return <SkillsSection ref={ref} id="softSkills" title="Soft Skills" data={data.softSkills} />;
    case "experience":
      return (
        <ExperienceSection
          ref={ref}
          id="experience"
          title="Experience"
          items={data.experience.items}
          itemIndices={itemIndices}
        />
      );
    case "projects":
      return (
        <ExperienceSection
          ref={ref}
          id="projects"
          title="Projects"
          items={data.projects.items}
          itemIndices={itemIndices}
        />
      );
    case "achievements":
      return <AchievementsSection ref={ref} data={data.achievements} />;
    case "education":
      return <EducationSection ref={ref} data={data.education} />;
    case "certifications":
      return <CertificationsSection ref={ref} data={data.certifications} />;
    default:
      return null;
  }
});

ResumeSection.displayName = "ResumeSection";
export default ResumeSection;
