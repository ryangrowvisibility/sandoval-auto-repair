"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#story", label: "Since 1982" },
  { href: "#services", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#standards", label: "Standards" },
  { href: "#faq", label: "Questions" },
  { href: "#contact", label: "Visit" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-5">
        <nav
          className={`flex w-full max-w-6xl items-center justify-between gap-6 rounded-full border border-ink/10 px-4 py-2 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            elevated
              ? "bg-cream-paper/85 shadow-[0_18px_44px_-30px_rgba(52,15,18,0.45)]"
              : "bg-cream-paper/55"
          }`}
        >
          <a
            href="#top"
            className="flex items-baseline gap-3"
            aria-label="Sandoval Auto Repair home"
          >
            <span className="font-display text-2xl italic font-medium tracking-tight text-oxblood">
              Sandoval
            </span>
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55">
              est. 1982
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-[12.5px] font-medium tracking-wide text-ink-soft transition-colors hover:bg-oxblood/8 hover:text-oxblood"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="tel:+15592662535"
              className="group hidden sm:inline-flex items-center gap-2.5 rounded-full bg-oxblood py-2 pl-4 pr-1.5 text-[13px] font-medium text-cream transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-oxblood-deep active:scale-[0.98]"
            >
              <span>(559) 266-2535</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brass text-oxblood-deep transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px">
                <PhoneIcon />
              </span>
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-10 w-10 md:hidden items-center justify-center rounded-full bg-cream-deep border border-ink/10"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-px w-4 bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "translate-y-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-px w-4 bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "-translate-y-1.5 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-30 md:hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-oxblood-deep/85 backdrop-blur-2xl" />
        <div className="relative flex h-full flex-col justify-between px-6 pt-28 pb-12">
          <ul className="flex flex-col gap-1">
            {links.map((l, i) => (
              <li
                key={l.href}
                style={{ transitionDelay: open ? `${100 + i * 70}ms` : "0ms" }}
                className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-4xl italic font-light text-cream hover:text-brass"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="tel:+15592662535"
            onClick={() => setOpen(false)}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-brass py-3 pl-5 pr-3 text-base font-medium text-oxblood-deep"
          >
            (559) 266-2535
            <PhoneIcon />
          </a>
        </div>
      </div>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
