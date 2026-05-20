export default function Contact() {
  return (
    <section
      id="contact"
      className="relative px-5 lg:px-10 py-28 lg:py-40 bg-oxblood text-cream overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(199, 167, 99, 0.6) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-12 gap-y-14 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-brass inline-flex items-center gap-3">
              <span className="block h-px w-10 bg-brass/40" />
              07 · Visit · Call
            </p>
            <h2 className="mt-10 font-display tracking-tight text-cream">
              <span className="block text-[clamp(2.2rem,5.6vw,4.6rem)] font-light leading-[1.02]">
                Five
              </span>
              <span className="block text-[clamp(2.2rem,5.6vw,4.6rem)] italic font-normal leading-[1.02] text-brass">
                five nine.
              </span>
              <span className="block text-[clamp(2.2rem,5.6vw,4.6rem)] font-light leading-[1.02]">
                Two six six.
              </span>
              <span className="block text-[clamp(2.2rem,5.6vw,4.6rem)] italic font-normal leading-[1.02] text-brass">
                two five three five.
              </span>
            </h2>
            <a
              href="tel:+15592662535"
              className="mt-10 group inline-flex items-center gap-3 rounded-full bg-brass py-3 pl-6 pr-2 text-[15px] font-medium text-oxblood-deep transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-gold-soft active:scale-[0.98]"
            >
              Call the shop
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-oxblood-deep text-cream transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="shell !bg-cream/8 !border-cream/12">
              <div className="inner-dark !bg-oxblood-deep p-8 lg:p-10">
                <dl className="space-y-8">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">
                      The shop
                    </dt>
                    <dd className="mt-3">
                      <p className="font-display text-2xl italic font-light text-cream">
                        525 N Wilson Avenue
                      </p>
                      <p className="text-cream/75 text-[14px] mt-1">
                        Fresno, CA 93728
                      </p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Sandoval%20Auto%20Repair&query_place_id=ChIJE7AdqrRglIAReEfUrn7rBdY"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-brass hover:text-gold-soft"
                      >
                        Open in Maps →
                      </a>
                    </dd>
                  </div>

                  <div className="border-t border-cream/10 pt-8">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">
                      Hours
                    </dt>
                    <dd className="mt-3 space-y-1.5 text-[14px] text-cream/85 font-mono tracking-wider">
                      <p>Mon — Fri · standard shop hours</p>
                      <p>Sat · By appointment</p>
                      <p>Sun · Closed</p>
                      <p className="text-cream/55 italic mt-2 text-[12px] font-body normal-case tracking-normal">
                        Call before drop-off; same-day diagnostic preferred.
                      </p>
                    </dd>
                  </div>

                  <div className="border-t border-cream/10 pt-8">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">
                      Service area
                    </dt>
                    <dd className="mt-3 text-[14px] text-cream/85 leading-relaxed">
                      Fresno · Clovis · Selma · Sanger · Fowler · greater
                      Fresno County
                    </dd>
                  </div>

                  <div className="border-t border-cream/10 pt-8">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">
                      Family
                    </dt>
                    <dd className="mt-3 text-[14px] text-cream/85 leading-relaxed">
                      Owned and operated by the Sandoval family since 1982.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
