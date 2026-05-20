export default function StandardsBand() {
  return (
    <section
      id="standards"
      className="relative px-5 lg:px-10 py-32 lg:py-44 bg-oxblood-deep text-cream overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(199, 167, 99, 0.6) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-brass inline-flex items-center gap-3">
          <span className="block h-px w-10 bg-brass/40" />
          04 · The standard of the house
          <span className="block h-px w-10 bg-brass/40" />
        </p>

        <h2 className="mt-12 font-display tracking-tight text-cream">
          <span className="block text-[clamp(2rem,5vw,4rem)] font-light italic">
            We tell you what is wrong,
          </span>
          <span className="block text-[clamp(2rem,5vw,4rem)] font-light">
            what can wait,
          </span>
          <span className="block text-[clamp(2rem,5vw,4rem)] italic text-brass">
            and what can be skipped.
          </span>
        </h2>

        <p className="mx-auto mt-12 max-w-2xl text-[16px] leading-[1.7] text-cream/85">
          The fastest way to lose a customer in a forty-three-year-old shop is
          to quote a job they don&apos;t need. We have built four decades of
          repeat business by being unwilling to do that — and unwilling to
          start now. The estimate you get from us is the same one we would
          give to our own family.
        </p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-cream/12 pt-12">
          {[
            { k: "Family-run", v: "Since 1982" },
            { k: "Average rating", v: "4.3 ★" },
            { k: "Aggregate reviews", v: "166+" },
          ].map((s) => (
            <div key={s.k}>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">
                {s.k}
              </p>
              <p className="mt-3 font-display text-3xl italic font-light text-cream">
                {s.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
