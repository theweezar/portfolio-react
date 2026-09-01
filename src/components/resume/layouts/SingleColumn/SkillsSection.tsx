import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { SkillsData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

interface Props {
  id: string;
  title: string;
  data: SkillsData;
  theme: TemplateThemeState;
}

const SkillsSection = forwardRef<HTMLElement, Props>(({ id, title, data, theme }, ref) => {
  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id={id}>
      <SectionTitle theme={theme}>{title}</SectionTitle>
      <div>
        <ul className="m-0 list-none p-0">
          {data.items.map((item, idx) => (
            <li key={idx} className="mb-2">
              <div>
                <p
                  className="m-0 mb-1.5 font-bold"
                  style={{ color: theme.color.secondary, fontFamily: theme.fontFamily.primary, fontSize: theme.fontSize.secondary * 0.88, lineHeight: theme.lineHeight, }}
                >
                  {item.label}
                </p>
                <p
                  className="m-0 font-normal"
                  style={{ color: theme.color.text, fontFamily: theme.fontFamily.secondary, fontSize: theme.fontSize.tertiary, lineHeight: theme.lineHeight, }}
                >
                  {item.list}
                </p>
              </div>
              {idx !== data.items.length - 1 && <Divider className="my-3" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

SkillsSection.displayName = "SkillsSection";
export default SkillsSection;
