import { forwardRef } from "react";
import type { CertificationsData } from "../../../../types/resume";
import SectionTitle from "./SectionTitle";

interface Props {
  data: CertificationsData;
}

const CertificationsSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  return (
    <section ref={ref} className="mb-8" id="certifications">
      <SectionTitle>Certifications</SectionTitle>
      <div className="flex flex-row flex-wrap">
        {data.items.map((item, idx) => (
          <div key={idx} className="max-w-[50%] flex-[0_0_50%]">
            <div className="font-inter">
              <div className="mb-1 text-base font-bold text-ink leading-[18px]">
                <a href={item.url} target="_blank" rel="noreferrer" className="text-ink no-underline">
                  {item.name}
                </a>
              </div>
              <div className="text-sm text-cv-text">{item.company}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

CertificationsSection.displayName = "CertificationsSection";
export default CertificationsSection;
