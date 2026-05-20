export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] px-5 lg:px-10 pt-36 pb-24"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[720px] w-[1100px] rounded-full bg-gradient-to-b from-burgundy/10 via-oxblood/4 to-transparent blur-3xl" />
        <div className="absolute bottom-[-160px] left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-brass/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Masthead */}
        <div className="rise flex items-center justify-between gap-4 border-b border-ink/12 pb-5 mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-oxblood">
            Wilson Ave · Fresno, CA
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55">
            Vol. XLIII · 1982 — 2026
          </span>
        </div>

        {/* Centered Typographic Monolith */}
        <div className="text-center">
          <p className="rise d1 font-mono text-[11px] uppercase tracking-[0.32em] text-oxblood mb-8 inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-oxblood/40" />
            Fresno&apos;s family auto shop
            <span className="block h-px w-10 bg-oxblood/40" />
          </p>

          <h1 className="rise d2 font-display tracking-tight">
            <span className="block font-light text-[clamp(3.5rem,12vw,11rem)] leading-[0.92] text-ink">
              Forty
            </span>
            <span className="block italic font-normal text-[clamp(3.5rem,12vw,11rem)] leading-[0.92] text-oxblood -mt-2">
              three
            </span>
            <span className="block font-light text-[clamp(3.5rem,12vw,11rem)] leading-[0.92] text-ink -mt-2">
              years.
            </span>
          </h1>

          <p className="rise d3 mx-auto mt-12 max-w-[36ch] font-display text-[clamp(1.3rem,2.6vw,1.85rem)] italic font-light leading-[1.35] text-ink-soft">
            One family. One Wilson Avenue address. The same Fresno phone
            number since 1982.
          </p>

          <div className="rise d4 mt-12 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+15592662535"
              className="group inline-flex items-center gap-3 rounded-full bg-oxblood py-3 pl-6 pr-2 text-[15px] font-medium text-cream transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-oxblood-deep active:scale-[0.98]"
            >
              <span>(559) 266-2535</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brass text-oxblood-deep transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a
              href="#story"
              className="group inline-flex items-center gap-3 rounded-full border border-ink/15 bg-cream-paper/60 py-3 pl-6 pr-2 text-[15px] font-medium text-ink-soft backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-cream-paper"
            >
              Read the story
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-oxblood text-cream transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Underline ledger */}
        <div className="rise d5 mt-20 grid grid-cols-2 md:grid-cols-4 gap-y-8 border-t border-ink/15 pt-10">
          <Stat label="Years" value="43" suffix="+" />
          <Stat label="Stars" value="4.3" />
          <Stat label="Reviews" value="70" suffix="+" />
          <Stat label="Address" value="525" suffix="N Wilson Ave" textual />
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  suffix,
  textual,
}: {
  label: string;
  value: string;
  suffix?: string;
  textual?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center px-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-oxblood">
        {label}
      </span>
      <span className="mt-3 flex items-baseline gap-1.5">
        <span className="font-display text-[clamp(2.3rem,5vw,3.4rem)] font-light leading-none text-ink">
          {value}
        </span>
        {!textual && suffix && (
          <span className="font-display text-[1.1rem] text-oxblood">
            {suffix}
          </span>
        )}
      </span>
      {textual && (
        <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55">
          {suffix}
        </span>
      )}
    </div>
  );
}
