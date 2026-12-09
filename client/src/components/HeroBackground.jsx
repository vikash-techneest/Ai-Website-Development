export function HeroBackground() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 right-0 w-[620px] h-[520px] rounded-full bg-[#7C3AED]/[0.09] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 -left-24 w-[440px] h-[440px] rounded-full bg-[#0EA5E9]/[0.08] blur-3xl"
        aria-hidden="true"
      />
    </>
  );
}
