import { forwardRef } from "react";
import { useTemplateTheme } from "../../../../context/useTemplateTheme";
import type { SkillsData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

interface Props {
  id: string;
  title: string;
  data: SkillsData;
}

const SkillsSection = forwardRef<HTMLElement, Props>(({ id, title, data }, ref) => {
  const { theme } = useTemplateTheme();

  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id={id}>
      <SectionTitle>{title}</SectionTitle>
      <div>
        <ul className="m-0 list-none p-0">
          {data.items.map((item, idx) => (
            <li key={idx} className="mb-2">
              <div>
                <p
                  className="m-0 mb-1.5 font-bold"
                  style={{ color: theme.secondaryColor, fontFamily: theme.primaryFontFamily, fontSize: theme.fontSizes.secondary }}
                >
                  {item.label}
                </p>
                <p
                  className="m-0 font-normal"
                  style={{ color: theme.textColor, fontFamily: theme.secondaryFontFamily, fontSize: theme.fontSizes.tertiary }}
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
