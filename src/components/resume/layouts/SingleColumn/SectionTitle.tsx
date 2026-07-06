interface Props {
  children: React.ReactNode;
}

export default function SectionTitle({ children }: Props) {
  return (
    <div className="section-title mb-4 border-b-[3px] border-ink pb-1 font-rubik text-[22px] font-medium uppercase text-ink">
      {children}
    </div>
  );
}
