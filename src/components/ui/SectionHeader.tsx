interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 lg:mb-14">
      <div className="flex items-center gap-3 font-mono-tech text-[13px] font-semibold uppercase tracking-[0.16em]">
        <span dir="ltr" className="ltr-tech text-primary">
          {index}
        </span>
        <span className="h-px w-6 bg-input" aria-hidden="true" />
        <span className="text-foreground">{eyebrow}</span>
      </div>

      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-card-foreground sm:text-4xl lg:text-[2.85rem] lg:leading-[1.06]">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-foreground sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
