import { RESUME_LAYOUTS, type LayoutKey } from "./layouts/registry";

interface Props {
  value: LayoutKey;
  onChange: (layoutKey: LayoutKey) => void;
}

export default function LayoutSwitcher({ value, onChange }: Props) {
  return (
    <div className="fixed bottom-28 right-4 z-[99999] print:hidden">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as LayoutKey)}
        className="cursor-pointer rounded-md border-none bg-[#444] px-3.5 py-2.5 text-sm text-white shadow-[0_2px_6px_rgba(0,0,0,0.2)]"
      >
        {Object.entries(RESUME_LAYOUTS).map(([key, layout]) => (
          <option key={key} value={key}>
            {layout.label}
          </option>
        ))}
      </select>
    </div>
  );
}
