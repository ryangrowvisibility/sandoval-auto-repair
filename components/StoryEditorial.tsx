export default function StoryEditorial() {
  return (
    <section id="story" className="relative px-5 lg:px-10 py-28 lg:py-40">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-oxblood inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-oxblood/40" />
            01 · The story
            <span className="block h-px w-10 bg-oxblood/40" />
          </p>
        </div>

        <h2 className="mt-10 text-center font-display text-[clamp(2.2rem,5vw,4rem)] font-light italic leading-[1.05] tracking-tight text-ink">
          A Fresno auto shop has stayed on the same corner
          <span className="text-oxblood not-italic"> for forty-three years.</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-7 text-[16.5px] leading-[1.7] text-ink-soft">
          <p className="md:col-span-2">
            <span className="float-left mr-3 mt-1 font-display text-[5.5rem] font-light leading-[0.78] text-oxblood">
              T
            </span>
            he Sandoval family opened the shop on N Wilson Avenue in 1982.
            Forty-three years later, the building is the same, the family is
            still on the property, and the customers who walked in during the
            Reagan administration still send their grown children in to get
            their brakes done. That kind of continuity is the rarest thing in
            the auto-repair business — and it is the entire pitch of this
            shop.
          </p>

          <p>
            Sandoval Auto Repair is a full-service mechanical shop. Engine
            diagnostics with current scan-tool generations. Transmission
            service and rebuilds. Brakes, electrical, heating and cooling, and
            tires — mounted and balanced in-house. Anything that drives in,
            we are equipped to diagnose. Anything that needs to drive out, we
            are equipped to repair.
          </p>

          <p>
            The shop is family-owned and family-run. The mechanics who do the
            work are the people who name the price, and the people who name
            the price are the people whose name is on the building. There is
            no service writer behind a desk reading a script. The estimate is
            in the bay, with the hood up, and you are welcome to be there
            when it&apos;s written.
          </p>

          <p className="md:col-span-2">
            The reviews — 166 of them across Birdeye, Google, and Yelp — keep
            arriving at the same handful of words: <em>fast</em>,{" "}
            <em>fair-priced</em>, <em>clear about what is being fixed and
            what should be watched</em>. That is the work this shop tries to
            be known for. It has tried for forty-three years.
          </p>
        </div>

        <div className="mt-16 flex justify-center">
          <span className="inline-flex items-center gap-4">
            <span className="block h-px w-12 bg-oxblood/30" />
            <span className="font-display text-2xl italic font-light text-oxblood">
              — Sandoval family
            </span>
            <span className="block h-px w-12 bg-oxblood/30" />
          </span>
        </div>
      </div>
    </section>
  );
}
