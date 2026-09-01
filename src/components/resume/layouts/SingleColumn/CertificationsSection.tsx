import { forwardRef } from "react";
import type { TemplateThemeState } from "../../../../context/templateTheme.types";
import type { CertificationsData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";

interface Props {
  data: CertificationsData;
  theme: TemplateThemeState;
}

const CertificationsSection = forwardRef<HTMLElement, Props>(({ data, theme }, ref) => {
  return (
    <section ref={ref} style={{ marginBottom: theme.sectionPadding }} id="certifications">
      <SectionTitle theme={theme}>Certifications</SectionTitle>
      <div className="flex flex-row flex-wrap">
        {data.items.map((item, idx) => (
          <div key={idx} className="max-w-[50%] flex-[0_0_50%]">
            <div>
              <div
                className="mb-1 font-bold"
                style={{ color: theme.color.secondary, fontFamily: theme.fontFamily.secondary, lineHeight: theme.lineHeight, }}
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="no-underline"
                  style={{
                    color: theme.color.primary,
                    fontSize: theme.fontSize.secondary * 0.88,
                  }}
                >
                  {item.name}
                </a>
              </div>
              <div style={{
                color: theme.color.text,
                fontSize: theme.fontSize.tertiary,
                lineHeight: theme.lineHeight,
              }}>
                {item.company}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

CertificationsSection.displayName = "CertificationsSection";
export default CertificationsSection;
