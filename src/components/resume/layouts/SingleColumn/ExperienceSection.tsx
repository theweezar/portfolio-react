import { forwardRef } from "react";
import calendarIcon from "../../../../assets/icons/calendar.svg";
import locationIcon from "../../../../assets/icons/location.svg";
import linkIcon from "../../../../assets/icons/link.svg";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

export interface ExperienceLikeItem {
  role: string;
  company?: string;
  time: string;
  location: string;
  url?: string;
  listTitle?: string;
  noBreak?: boolean;
  bullets: string[];
}

interface Props {
  id: string;
  title: string;
  items: ExperienceLikeItem[];
  itemIndices?: number[];
}

const ExperienceSection = forwardRef<HTMLElement, Props>(({ id, title, items, itemIndices }, ref) => {
  const indices = itemIndices ?? items.map((_, idx) => idx);

  return (
    <section ref={ref} className="mb-8" id={id}>
      <SectionTitle>{title}</SectionTitle>
      {indices.map((idx, pos) => {
        const item = items[idx];
        return (
          <div key={idx}>
            <div className={item.noBreak ? "no-break" : undefined}>
              <div className="mb-1 font-rubik text-lg font-medium text-ink">{item.role}</div>
              {item.company && (
                <div className="mb-1 font-inter text-base font-bold text-accent">{item.company}</div>
              )}
              <div className="mb-1 flex flex-row font-inter">
                <div className="mr-[15px] flex items-center text-sm font-bold text-cv-text">
                  <span className="mr-1 translate-y-px">
                    <img src={calendarIcon} alt="" />
                  </span>
                  <span>{item.time}</span>
                </div>
                <div className="flex items-center text-sm font-bold text-cv-text">
                  <span className="mr-1 translate-y-px">
                    <img src={locationIcon} alt="" />
                  </span>
                  <span>{item.location}</span>
                </div>
              </div>
              {item.url && (
                <div className="mb-1 font-inter text-sm text-cv-text">
                  <span className="translate-y-px">
                    <img src={linkIcon} alt="" />
                  </span>
                  <span>
                    <a href={item.url} target="_blank" rel="noreferrer" className="text-cv-text no-underline">
                      {item.url}
                    </a>
                  </span>
                </div>
              )}
              <div className="font-inter text-sm">
                {item.listTitle && <div className="mb-1 text-cv-text">{item.listTitle}</div>}
                <ul className="m-0 pl-[18px]">
                  {item.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>
                      <p className="m-0 mb-1 text-cv-text" dangerouslySetInnerHTML={{ __html: bullet }} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {pos !== indices.length - 1 && <Divider className="my-4" />}
          </div>
        );
      })}
    </section>
  );
});

ExperienceSection.displayName = "ExperienceSection";
export default ExperienceSection;
