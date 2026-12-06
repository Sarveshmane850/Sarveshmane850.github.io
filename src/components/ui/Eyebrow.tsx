/** Small section label: a signal dot + mono text. */
export function Eyebrow({ label, className = "" }: { label: string; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      {label}
    </p>
  );
}
