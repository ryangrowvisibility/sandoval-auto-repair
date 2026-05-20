export default function YearSpan() {
  return (
    <section className="relative px-5 lg:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-baseline justify-between gap-6">
          <span className="font-display text-[clamp(3.4rem,9vw,6.4rem)] font-light leading-none text-oxblood/85">
            1982
          </span>
          <div className="flex-1 relative h-px self-center">
            <div className="absolute inset-0 bg-ink/20" />
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 bg-cream font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55">
              Forty-three years
            </div>
          </div>
          <span className="font-display text-[clamp(3.4rem,9vw,6.4rem)] font-light italic leading-none text-ink">
            2026
          </span>
        </div>
        <p className="mt-10 text-center font-display text-2xl italic font-light text-ink-soft max-w-2xl mx-auto">
          Same family. Same Wilson Avenue address.
          <span className="block text-oxblood not-italic">
            Same Fresno phone number.
          </span>
        </p>
      </div>
    </section>
  );
}
