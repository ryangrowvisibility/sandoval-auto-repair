const steps = [
  {
    n: "i",
    title: "Drop off or call",
    body: "Same phone number since 1982. Same family answering.",
  },
  {
    n: "ii",
    title: "Diagnose in the bay",
    body: "The estimate is written with the hood up — and you are welcome to watch.",
  },
  {
    n: "iii",
    title: "Honest line items",
    body: "What the job needs today. What can wait. What can be skipped.",
  },
  {
    n: "iv",
    title: "Authorize before the wrench",
    body: "No surprises. No work done without your signature on it first.",
  },
  {
    n: "v",
    title: "Repair, road-test",
    body: "Job done, driven, verified before we hand keys back.",
  },
];

export default function ProcessStrip() {
  return (
    <section id="process" className="relative px-5 lg:px-10 py-28 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-oxblood inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-oxblood/40" />
            03 · The process
            <span className="block h-px w-10 bg-oxblood/40" />
          </p>
          <h2 className="mt-10 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-light italic leading-[1.05] text-ink">
            Five steps. <span className="not-italic text-oxblood">No surprises.</span>
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="relative shell"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="inner p-6 h-full flex flex-col">
                <span className="font-display text-[3.2rem] leading-none font-light italic text-oxblood">
                  {s.n}.
                </span>
                <h3 className="mt-5 font-display text-xl font-medium text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-soft">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
