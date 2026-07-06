export default function Divider({ className = "" }: { className?: string }) {
  return <div className={`block h-px border-b border-dashed border-cv-border ${className}`} />;
}
