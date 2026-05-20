const services = [
  {
    n: "I",
    name: "Engine Diagnostics",
    detail:
      "Check-engine lights, intermittent stalls, rough idle, lost compression. Current-generation scan tools paired with the experience to know when the code is the answer and when the code is the symptom.",
  },
  {
    n: "II",
    name: "Transmission Service & Rebuilds",
    detail:
      "Fluid service on the schedule the manufacturer published — not whenever the dealer says. Full rebuilds on automatics that have earned them, with road-test verification before the truck leaves the bay.",
  },
  {
    n: "III",
    name: "Brake Repair",
    detail:
      "Pads, rotors, lines, master cylinders, ABS modules. Honest assessment of what needs replacement now versus next service. We will tell you when the pads have life left.",
  },
  {
    n: "IV",
    name: "Electrical Repair",
    detail:
      "Charging-system faults, parasitic draws, harness wear, ground-point corrosion. The kind of work modern shops outsource and we still do in-house.",
  },
  {
    n: "V",
    name: "Heating & Cooling",
    detail:
      "AC service that holds through a Central Valley summer. Heater core, blend doors, blower motors, refrigerant — diagnosed and repaired by the same person.",
  },
  {
    n: "VI",
    name: "Tire Service",
    detail:
      "Mount, balance, rotation, pressure, alignment-adjacent advice. New tires sourced through the channels we have used for four decades.",
  },
];

export default function ServicesList() {
  return (
    <section
      id="services"
      className="relative px-5 lg:px-10 py-28 lg:py-40 bg-cream-deep/55"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-oxblood inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-oxblood/40" />
            02 · The work
            <span className="block h-px w-10 bg-oxblood/40" />
          </p>
          <h2 className="mt-10 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-light leading-[1.05] tracking-tight text-ink">
            Six trades the bay has been built around
            <span className="block italic text-oxblood">
              for the same forty-three years.
            </span>
          </h2>
        </div>

        <ol className="divide-y divide-ink/12 border-y border-ink/14">
          {services.map((s) => (
            <li
              key={s.n}
              className="group grid grid-cols-12 gap-6 py-9 lg:py-12 transition-colors hover:bg-cream-paper/60"
            >
              <div className="col-span-12 md:col-span-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-oxblood">
                  {s.n}
                </span>
              </div>
              <div className="col-span-12 md:col-span-6">
                <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.4rem)] font-light italic leading-tight text-ink group-hover:text-oxblood transition-colors">
                  {s.name}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-4">
                <p className="text-[15px] leading-[1.7] text-ink-soft">
                  {s.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-center font-mono text-[11px] uppercase tracking-[0.28em] text-ink/55 max-w-xl mx-auto">
          If we cannot do the job well, we will tell you that — and refer you
          to a shop we trust.
        </p>
      </div>
    </section>
  );
}
