import { forwardRef } from "react";
import type { SkillsData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

interface Props {
  id: string;
  title: string;
  data: SkillsData;
}

const SkillsSection = forwardRef<HTMLElement, Props>(({ id, title, data }, ref) => {
  return (
    <section ref={ref} className="mb-8" id={id}>
      <SectionTitle>{title}</SectionTitle>
      <div className="text-sm">
        <ul className="m-0 list-none p-0">
          {data.items.map((item, idx) => (
            <li key={idx} className="mb-2">
              <div>
                <p className="m-0 mb-1.5 font-rubik text-base font-bold text-accent">{item.label}</p>
                <p className="m-0 font-inter text-sm font-normal text-cv-text">{item.list}</p>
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
