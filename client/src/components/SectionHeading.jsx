export function SectionHeading({ eyebrow, heading, description, align = 'center', dark = false }) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl';

  return (
    <div className={alignment} data-aos="fade-up">
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
            dark
              ? 'bg-white/10 text-cyan-300 border border-white/15'
              : 'bg-[#7C3AED]/10 text-[#6D28D9] border border-[#7C3AED]/20'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight ${
          dark ? 'text-white' : 'text-[#0B0F19]'
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
