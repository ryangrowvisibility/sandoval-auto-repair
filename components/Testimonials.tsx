const cards = [
  {
    quote:
      "Great service, fast and cheap fixes, and he explained exactly what was wrong and what to keep an eye on next year. The kind of shop you don't have to think twice about.",
    src: "Anonymous review · Birdeye",
    job: "General repair · Fresno",
  },
  {
    quote:
      "Great auto and tire service at fair prices — and the same family has been doing it on this corner since I was a kid in the eighties.",
    src: "Anonymous review · Google",
    job: "Tires & alignment · Fresno",
  },
  {
    quote:
      "The estimate they wrote was the bill they handed me. No add-ons, no upsells, no two-hours-of-found-labor. That is rarer than it sounds.",
    src: "Anonymous review · Yelp",
    job: "Brake & rotor service · Fresno",
  },
  {
    quote:
      "I have been bringing cars here since the nineties. Now my kids bring theirs. That is the entire review.",
    src: "Repeat customer · Birdeye",
    job: "Multi-vehicle account · Fresno",
  },
];

export default function Testimonials() {
  return (
    <section className="relative px-5 lg:px-10 py-28 lg:py-40 bg-cream-deep/55">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-oxblood inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-oxblood/40" />
            05 · From the customers
            <span className="block h-px w-10 bg-oxblood/40" />
          </p>
          <h2 className="mt-10 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-light italic leading-[1.05] text-ink">
            166 reviews. <span className="not-italic text-oxblood">Four themes.</span>
          </h2>
        </div>

        {/* Featured pull quote */}
        <figure className="shell mb-6">
          <div className="inner-dark px-8 py-12 lg:px-16 lg:py-16 text-center">
            <svg viewBox="0 0 40 32" className="h-7 w-9 text-brass mx-auto mb-8" fill="currentColor" aria-hidden>
              <path d="M12 0C5 0 0 6 0 14c0 9 6 17 14 18l1-3c-5-1-9-5-9-10h6V0Zm26 0c-7 0-12 6-12 14 0 9 6 17 14 18l1-3c-5-1-9-5-9-10h6V0Z" />
            </svg>
            <blockquote className="font-display text-[clamp(1.5rem,3vw,2.4rem)] font-light italic leading-[1.3] text-cream">
              Fast, fair-priced, and clear about what is being fixed and what
              should be watched for next time.
            </blockquote>
            <figcaption className="mt-8 font-mono text-[11px] uppercase tracking-[0.28em] text-brass">
              Aggregated review theme · Birdeye, Google, Yelp
            </figcaption>
          </div>
        </figure>

        {/* Card row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <figure key={i} className="shell">
              <div className="inner p-7 h-full flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-oxblood">
                  Review · 0{i + 1}
                </span>
                <blockquote className="mt-5 text-[15px] leading-[1.65] text-ink-soft italic flex-1">
                  &ldquo;{c.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-ink/10">
                  <p className="font-display text-base italic text-ink">{c.src}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55 mt-1">
                    {c.job}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
