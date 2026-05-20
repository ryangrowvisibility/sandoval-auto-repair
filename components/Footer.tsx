export default function Footer() {
  return (
    <footer className="relative bg-oxblood-deep text-cream/65 px-5 lg:px-10 pt-20 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10 pb-12 border-b border-cream/10">
          <div className="col-span-12 lg:col-span-5">
            <a href="#top" className="inline-flex items-baseline gap-3">
              <span className="font-display text-3xl italic font-light text-cream">
                Sandoval
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">
                est. 1982
              </span>
            </a>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.65]">
              A Fresno family auto-repair shop on N Wilson Avenue since 1982.
              Engine diagnostics, transmissions, brakes, electrical, heating &
              cooling, and tires — done by the same hands for forty-three
              years.
            </p>
          </div>

          <nav className="col-span-6 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass mb-4">
              Site
            </p>
            <ul className="space-y-2 text-[14px]">
              {[
                ["#story", "Story"],
                ["#services", "Work"],
                ["#process", "Process"],
                ["#standards", "Standards"],
                ["#faq", "Questions"],
                ["#contact", "Visit"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="hover:text-cream transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass mb-4">
              Listed on
            </p>
            <ul className="space-y-2 text-[14px]">
              <li>Google · 4.2 ★ / 48</li>
              <li>Yelp · 4.3 ★ / 47</li>
              <li>Birdeye · 4.3 ★ / 71</li>
              <li>BBB · Fresno profile</li>
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass mb-4">
              Shop
            </p>
            <p className="text-[14px] leading-[1.7]">
              525 N Wilson Avenue
              <br />
              Fresno, CA 93728
            </p>
            <a
              href="tel:+15592662535"
              className="mt-4 inline-block font-display text-2xl italic font-light text-cream hover:text-brass transition-colors"
            >
              (559) 266-2535
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-[12px]">
          <p>© 2026 Sandoval Auto Repair · A Fresno family business since 1982</p>
          <p className="font-mono uppercase tracking-[0.28em] text-cream/40">
            525 N Wilson Ave · 93728
          </p>
        </div>
      </div>
    </footer>
  );
}
