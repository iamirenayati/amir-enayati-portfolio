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
        <span className="text-[#8B5CF6]">{index}</span>
        <span className="h-px w-6 bg-white/20" aria-hidden="true" />
        <span className="text-zinc-400">{eyebrow}</span>
      </div>

      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#F3F3F7] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.06]">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#A4A4B3] sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
