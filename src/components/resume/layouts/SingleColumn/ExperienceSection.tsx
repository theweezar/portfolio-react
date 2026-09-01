import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";
import { FontAWSIcon } from "./FontAWSIcon";

export interface ExperienceLikeItem {
  role: string;
  company?: string;
  time: string;
  location: string;
  url?: string;
  listTitle?: string;
  bullets: string[];
}

interface Props {
  id: string;
  title: string;
  items: ExperienceLikeItem[];
  itemIndices?: number[];
  theme: TemplateThemeState;
}

const ExperienceSection = forwardRef<HTMLElement, Props>(({ id, title, items, itemIndices, theme }, ref) => {
  const indices = itemIndices ?? items.map((_, idx) => idx);

  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id={id}>
      <SectionTitle theme={theme}>{title}</SectionTitle>
      {indices.map((idx, pos) => {
        const item = items[idx];
        return (
          <div key={idx}>
            <div className="no-break">
              <div
                className="mb-1 font-medium"
                style={{ color: theme.color.primary, fontFamily: theme.fontFamily.primary, fontSize: theme.fontSize.secondary, lineHeight: theme.lineHeight, }}
              >
                {item.role}
              </div>
              {item.company && (
                <div
                  className="mb-1 font-bold"
                  style={{ color: theme.color.secondary, fontFamily: theme.fontFamily.secondary, fontSize: theme.fontSize.secondary * 0.88, lineHeight: theme.lineHeight, }}
                >
                  {item.company}
                </div>
              )}
              <div
                className="mb-1 flex flex-row"
                style={{ fontFamily: theme.fontFamily.secondary, fontSize: theme.fontSize.tertiary, lineHeight: theme.lineHeight, }}
              >
                <div className="mr-[15px] flex items-center font-bold" style={{ color: theme.color.text }}>
                  <span className="mr-1">
                    <FontAWSIcon size={13} name="calendar" color={theme.color.text} />
                  </span>
                  <span className="translate-y-[1px]">{item.time}</span>
                </div>
                <div className="flex items-center font-bold" style={{ color: theme.color.text }}>
                  <span className="mr-1">
                    <FontAWSIcon size={13} name="location" color={theme.color.text} />
                  </span>
                  <span className="translate-y-[1px]">{item.location}</span>
                </div>
              </div>
              {item.url && (
                <div
                  className="mb-1 flex items-center"
                  style={{ color: theme.color.text, fontFamily: theme.fontFamily.secondary, fontSize: theme.fontSize.tertiary, lineHeight: theme.lineHeight, }}
                >
                  <span className="mr-1">
                    <FontAWSIcon size={13} name="link" color={theme.color.text} />
                  </span>
                  <span className="translate-y-[1px]">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="no-underline"
                      style={{ color: theme.color.text }}
                    >
                      {item.url}
                    </a>
                  </span>
                </div>
              )}
              <div style={{ fontFamily: theme.fontFamily.secondary, fontSize: theme.fontSize.tertiary, lineHeight: theme.lineHeight, }}>
                {item.listTitle && (
                  <div className="mb-1" style={{ color: theme.color.text }}>
                    {item.listTitle}
                  </div>
                )}
                <ul className="m-0 list-disc pl-[18px]" style={{ color: theme.color.text }}>
                  {item.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>
                      <p
                        className="m-0 mb-1"
                        style={{ color: theme.color.text }}
                        dangerouslySetInnerHTML={{ __html: bullet }}
                      />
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
