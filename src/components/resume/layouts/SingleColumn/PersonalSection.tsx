import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { MetaFieldName, MetaItem, PersonalData } from "../../../../types/resume";
import { FontAWSIcon } from "./FontAWSIcon";

interface Props {
  data: PersonalData;
  theme: TemplateThemeState;
}

const META_LINK_HREF: Partial<Record<MetaFieldName, (value: string) => string>> = {
  phone: (value) => `tel:${value.replace(/[^\d+]/g, "")}`,
  email: (value) => `mailto:${value}`,
  linkedin: (value) => value,
  facebook: (value) => value,
  twitter: (value) => value,
  instagram: (value) => value,
};

const PersonalSection = forwardRef<HTMLElement, Props>(({ data, theme }, ref) => {
  const metaRow = data.meta.filter((item) => item.value).reduce((acc, item, idx) => {
    if (idx % 3 === 0) acc.push([]);
    acc[acc.length - 1].push(item);
    return acc;
  }, [] as Array<Array<MetaItem>>);

  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="personal">
      <h1
        className="mt-0 mb-1 text-[3rem] font-medium"
        style={{
          color: theme.color.primary,
          fontFamily: theme.fontFamily.primary,
          lineHeight: theme.lineHeight,
        }}
      >
        {data.name}
      </h1>
      <h2
        className="mt-0 mb-2 font-medium"
        style={{
          color: theme.color.secondary,
          fontFamily: theme.fontFamily.primary,
          fontSize: theme.fontSize.secondary + 2,
          lineHeight: theme.lineHeight,
        }}
      >
        {data.position}
      </h2>
      <div className="flex flex-row flex-wrap" style={{ fontFamily: theme.fontFamily.secondary }}>
        {metaRow.map((row, rowIndex) => (
          <div key={`meta-row-${rowIndex}`} className="flex flex-row flex-wrap w-full mb-2 last:mb-0">
            {row.map((item, idx) => {
              const hrefBuilder = META_LINK_HREF[item.name];
              const href = hrefBuilder ? hrefBuilder(item.value) : undefined;
              return (
                <div
                  key={`meta-row-${rowIndex}-item-${idx}`}
                  className="mr-4 flex items-center font-bold min-w-[150px]"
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
        ))}
      </div>
    </section>
  );
});

PersonalSection.displayName = "PersonalSection";
export default PersonalSection;
