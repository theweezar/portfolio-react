import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { ResumeData, SectionId } from "../../../../types/resume";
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
  theme: TemplateThemeState;
  itemIndices?: number[];
}

const ResumeSection = forwardRef<HTMLElement, Props>(({ sectionId, data, theme, itemIndices }, ref) => {
  switch (sectionId) {
    case "personal":
      return <PersonalSection ref={ref} data={data.personal} theme={theme} />;
    case "profile":
      return <ProfileSection ref={ref} data={data.profile} theme={theme} />;
    case "techSkills":
      return (
        <SkillsSection ref={ref} id="techSkills" title="Technical Skills" data={data.techSkills} theme={theme} />
      );
    case "softSkills":
      return <SkillsSection ref={ref} id="softSkills" title="Soft Skills" data={data.softSkills} theme={theme} />;
    case "experience":
      return (
        <ExperienceSection
          ref={ref}
          id="experience"
          title="Experience"
          items={data.experience.items}
          itemIndices={itemIndices}
          theme={theme}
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
          theme={theme}
        />
      );
    case "achievements":
      return <AchievementsSection ref={ref} data={data.achievements} theme={theme} />;
    case "education":
      return <EducationSection ref={ref} data={data.education} theme={theme} />;
    case "certifications":
      return <CertificationsSection ref={ref} data={data.certifications} theme={theme} />;
    default:
      return null;
  }
});

ResumeSection.displayName = "ResumeSection";
export default ResumeSection;
