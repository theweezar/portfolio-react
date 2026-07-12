import { forwardRef } from "react";
import { useTemplateTheme } from "../../../../context/useTemplateTheme";
import type { MetaFieldName, PersonalData } from "../../../../types/resume";
import { FontAWSIcon } from "./FontAWSIcon";

interface Props {
  data: PersonalData;
}

const META_LINK_HREF: Partial<Record<MetaFieldName, (value: string) => string>> = {
  phone: (value) => `tel:${value.replace(/[^\d+]/g, "")}`,
  email: (value) => `mailto:${value}`,
  linkedin: (value) => value,
  facebook: (value) => value,
  twitter: (value) => value,
  instagram: (value) => value,
};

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
                className="mr-4 mb-2 flex items-center font-bold min-w-[150px] last:mr-0"
                style={{ fontSize: theme.fontSize.tertiary * 0.92, lineHeight: theme.lineHeight, color: theme.color.text }}
              >
                <span className="mr-1">
                  <FontAWSIcon size={13} name={item.name} color={theme.color.secondary} />
                </span>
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
