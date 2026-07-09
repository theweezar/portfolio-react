import { forwardRef } from "react";
import type { PersonalData } from "../../../../types/resume";

interface Props {
  data: PersonalData;
}

const PersonalSection = forwardRef<HTMLElement, Props>(({ data }, ref) => {
  return (
    <section ref={ref} className="mb-8" id="personal">
      <h1 className="mt-0 mb-1 font-rubik text-[3rem] font-medium">{data.name}</h1>
      <h2 className="mt-0 mb-2 font-rubik text-xl font-medium text-accent">{data.position}</h2>
      <div className="mb-1 flex flex-row flex-wrap font-inter">
        {data.contacts.map((contact, idx) => (
          <div
            key={idx}
            className={`flex items-center text-[13px] font-bold text-cv-text ${
              idx === 0 ? "mr-0 max-w-[150px] flex-[0_0_150px]" : "mr-4"
            }`}
          >
            <i className={`icon ${contact.icon} mr-[3px] translate-y-[2px] text-sm text-accent`} />
            <span className="translate-y-[1px]">
              {contact.href ? (
                <a
                  href={contact.href}
                  target={contact.newTab ? "_blank" : undefined}
                  rel={contact.newTab ? "noreferrer" : undefined}
                  className="text-[13px] font-bold text-cv-text no-underline"
                >
                  {contact.text}
                </a>
              ) : (
                contact.text
              )}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-row flex-wrap font-inter">
        {data.meta.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center text-[13px] font-bold text-cv-text ${
              idx === 0 ? "mr-0 max-w-[150px] flex-[0_0_150px]" : "mr-4"
            }`}
          >
            <i className={`icon ${item.icon} mr-[3px] translate-y-[2px] text-sm text-accent`} />
            <span className="translate-y-[1px]">{item.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
});

PersonalSection.displayName = "PersonalSection";
export default PersonalSection;
