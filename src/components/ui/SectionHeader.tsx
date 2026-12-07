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
      <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.18em]">
        <span className="font-medium text-primary">{index}</span>
        <span className="h-px w-6 bg-border" aria-hidden="true" />
        <span className="text-muted-foreground">{eyebrow}</span>
      </div>

      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-card-foreground sm:text-4xl lg:text-[2.85rem] lg:leading-[1.06]">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
