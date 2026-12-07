interface OrgLogoProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'wide';
}

const SIZE_CLASSES: Record<NonNullable<OrgLogoProps['size']>, string> = {
  sm: 'h-10 w-10 p-1.5',
  md: 'h-12 w-12 p-1.5',
  wide: 'h-11 w-14 p-1.5',
};

/**
 * Crisp white gallery emblem frame so dark calligraphy, transparent crests,
 * and colorful brand marks remain sharp and readable in both Light and Dark modes.
 */
export function OrgLogo({ src, alt = '', size = 'md' }: OrgLogoProps) {
  if (!src) return null;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-white shadow-[0_1px_2px_rgba(20,20,19,0.06)] ${SIZE_CLASSES[size]}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    </span>
  );
}
