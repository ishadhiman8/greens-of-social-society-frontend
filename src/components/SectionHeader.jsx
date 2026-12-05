export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1   text-xs font-semibold uppercase tracking-wider ${
            light
              ? 'bg-white/15 text-[#83C900]'
              : 'bg-[#006B32]/10 text-[#006B32]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              light ? 'bg-[#F28C00]' : 'bg-[#32A852]'
            }`}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={`mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl ${
          light ? 'text-white' : 'text-[#004D26]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-base leading-relaxed sm:text-lg ${
            light ? 'text-white/85' : 'text-[#24352B]/80'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
