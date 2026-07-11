import { forwardRef, type ReactNode } from "react";
import { useTemplateTheme } from "../../../../context/useTemplateTheme";
import type { MetaFieldName, PersonalData } from "../../../../types/resume";
import { CalendarIcon, LinkIcon, LocationIcon } from "../../../icon";

interface Props {
  data: PersonalData;
}

const FONT_ICON_CLASS: Partial<Record<MetaFieldName, string>> = {
  phone: "resume-icon-42-free-call-phone",
  email: "resume-icon-email-01",
  facebook: "resume-icon-25-free-facebook",
  twitter: "resume-icon-29-twitter",
  instagram: "resume-icon-28-instagram",
};

const META_LINK_HREF: Partial<Record<MetaFieldName, (value: string) => string>> = {
  phone: (value) => `tel:${value.replace(/[^\d+]/g, "")}`,
  email: (value) => `mailto:${value}`,
  linkedin: (value) => value,
  facebook: (value) => value,
  twitter: (value) => value,
  instagram: (value) => value,
};

function renderMetaIcon(name: MetaFieldName, color: string): ReactNode {
  if (name === "birthdate") return <CalendarIcon width={14} height={14} />;
  if (name === "address") return <LocationIcon width={14} height={14} />;
  if (name === "linkedin") return <LinkIcon width={14} height={14} />;
  const iconClass = FONT_ICON_CLASS[name];
  if (!iconClass) return null;
  return <i className={`icon ${iconClass} text-sm`} style={{ color }} />;
}

const PersonalSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  const { theme } = useTemplateTheme();

  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="personal">
      <h1
        className="mt-0 mb-1 text-[3rem] font-medium"
        style={{ color: theme.color.primary, fontFamily: theme.fontFamily.primary }}
      >
        {data.name}
      </h1>
      <h2
        className="mt-0 mb-2 font-medium"
        style={{
          color: theme.color.secondary,
          fontFamily: theme.fontFamily.primary,
          fontSize: theme.fontSize.secondary, lineHeight: theme.lineHeight,
        }}
      >
        {data.position}
      </h2>
      <div className="flex flex-row flex-wrap" style={{ fontFamily: theme.fontFamily.secondary }}>
        {data.meta
          .filter((item) => item.value)
          .map((item, idx) => {
            const hrefBuilder = META_LINK_HREF[item.name];
            const href = hrefBuilder ? hrefBuilder(item.value) : undefined;
            return (
              <div
                key={idx}
                className="mr-4 flex items-center font-bold"
                style={{ fontSize: theme.fontSize.tertiary, lineHeight: theme.lineHeight, color: theme.color.text }}
              >
                <span className="mr-[3px] translate-y-[2px]">{renderMetaIcon(item.name, theme.color.secondary)}</span>
                <span className="translate-y-[1px]">
                  {href ? (
                    <a href={href} className="no-underline" style={{ color: theme.color.text }}>
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </span>
              </div>
            );
          })}
      </div>
    </section>
  );
});

PersonalSection.displayName = "PersonalSection";
export default PersonalSection;
