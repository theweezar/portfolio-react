interface Props {
  hasBorder: boolean;
  onToggleBorder: () => void;
}

const buttonBaseClass =
  "fixed right-4 z-[99999] cursor-pointer rounded-md border-none px-3.5 py-2.5 text-sm text-white shadow-[0_2px_6px_rgba(0,0,0,0.2)]";

export default function PrintControls({ hasBorder, onToggleBorder }: Props) {
  return (
    <div className="print:hidden">
      <button
        type="button"
        onClick={() => window.print()}
        className={`${buttonBaseClass} bottom-4 bg-[#0078d4]`}
      >
        Print
      </button>
      <button type="button" onClick={onToggleBorder} className={`${buttonBaseClass} bottom-16 bg-[#444]`}>
        {hasBorder ? "Hide Borders" : "Show Borders"}
      </button>
    </div>
  );
}
