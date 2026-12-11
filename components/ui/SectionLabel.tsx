interface SectionLabelProps {
  text: string;
  className?: string;
}

export function SectionLabel({ text, className = "" }: SectionLabelProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className="h-px w-6 bg-[#C7B58C]" aria-hidden="true" />
      <span className="font-display text-[11px] font-medium uppercase tracking-[0.26em] text-[#C7B58C]">
        {text}
      </span>
    </div>
  );
}
