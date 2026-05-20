"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Have you really been at this address since 1982?",
    a: "Yes. 525 N Wilson Avenue in Fresno has been a Sandoval Auto Repair shop continuously since 1982. The building is the same. The family is the same. The phone number on the front of the property has not changed in four decades.",
  },
  {
    q: "What does the shop work on?",
    a: "Engine diagnostics, transmission service and rebuilds, brake repair, electrical work, heating and cooling, and tire service — mount, balance, rotation. Anything on the mechanical side of a passenger vehicle is in our scope.",
  },
  {
    q: "Will you give an honest answer about what my car actually needs?",
    a: "Yes — that is the work we are most proud of. The estimate we write down is the estimate we would give a member of our own family. If a job can wait, we will say so. If a repair is unnecessary, we will tell you. The goal is the next forty-three years of your business, not the next invoice.",
  },
  {
    q: "Do I have to leave the car all day?",
    a: "Most diagnostic work and routine service is same-day if you drop off in the morning. Larger jobs — transmission rebuilds, full brake-system work, electrical chases — usually take longer, and we will give you a written timeline before we start.",
  },
  {
    q: "Do you do drive-up diagnostics on a check-engine light?",
    a: "Yes. Bring the car by — we will scan it, talk through what the code means in this make and model, and tell you whether it is a now repair or a watch-it-next-month repair. We do not charge to read codes.",
  },
  {
    q: "How does the BBB rating affect what you do?",
    a: "We carry a Better Business Bureau profile because we have been a Fresno business long enough that one exists. There is one historical unresponded complaint on the profile, and we acknowledge it in the open. We would rather fix any issue today, in person, in our bay, than litigate one in a directory comment field. If something is wrong with work we did, call us first.",
  },
  {
    q: "Do you take walk-ins?",
    a: "Yes — but if the work is anything beyond a quick look, we may ask you to come back for a scheduled estimate so we can give the car the attention it deserves. The shop is run as a small operation, on purpose, so the same hands can stay on each job.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative px-5 lg:px-10 py-28 lg:py-40">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-oxblood inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-oxblood/40" />
            06 · Questions before you call
            <span className="block h-px w-10 bg-oxblood/40" />
          </p>
          <h2 className="mt-10 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-light italic leading-[1.05] text-ink">
            The seven we hear
            <span className="not-italic text-oxblood"> the most.</span>
          </h2>
        </div>

        <ul className="border-y border-ink/14 divide-y divide-ink/12">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start justify-between gap-6 py-7 text-left transition-colors hover:bg-cream-paper/55"
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-oxblood pt-2">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-[clamp(1.2rem,2vw,1.6rem)] font-light italic leading-snug text-ink">
                      {f.q}
                    </h3>
                  </div>
                  <span
                    className={`relative mt-3 block h-5 w-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-oxblood" />
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-oxblood" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-8 pl-12 max-w-3xl text-[15px] leading-[1.7] text-ink-soft">
                      {f.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
