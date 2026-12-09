export function SectionHeading({ eyebrow, heading, description, align = 'center', dark = false }) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl';

  return (
    <div className={alignment} data-aos="fade-up">
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2.5 ${
            dark
              ? 'bg-white/10 text-cyan-300 border border-white/15'
              : 'bg-[#EFEAFF] text-[#6D28D9] border border-[#7C3AED]/15'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-codivox-gradient" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-tight ${
          dark ? 'text-white' : 'text-[#0B0F19]'
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p className={`mt-2.5 text-sm sm:text-base leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
