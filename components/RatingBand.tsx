export default function RatingBand() {
  const platforms = [
    { name: "Birdeye", rating: "4.3", count: "71" },
    { name: "Google", rating: "4.2", count: "48" },
    { name: "Yelp", rating: "4.3", count: "47" },
  ];
  return (
    <section className="relative border-y border-ink/12 bg-cream-deep/60 px-5 lg:px-10 py-10">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-y-6 items-center">
        <div className="md:col-span-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-oxblood">
            Across the platforms
          </p>
          <p className="mt-2 font-display text-2xl italic font-light text-ink">
            166 reviews · 4.3 average
          </p>
        </div>
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between gap-3 border-l border-ink/15 pl-5 py-1"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55">
                  {p.name}
                </p>
                <p className="mt-1 font-display text-xl text-ink">
                  {p.rating}{" "}
                  <span className="text-brass-deep text-base">★</span>
                </p>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55">
                {p.count} reviews
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
