const explore = [
  { href: "/#services", label: "Services" },
  { href: "/#industries", label: "Industries" },
  { href: "/#why", label: "Why us" },
  { href: "/#process", label: "Process" },
];

const linkClass =
  "transition-colors hover:text-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber";
const columnLabel =
  "mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-white/60";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* Content band — brand/address on the left, Explore + Contact grouped
          to the right, copyright directly beneath. Sits above the watermark. */}
      <div className="lx-container relative z-10 pt-[clamp(48px,6vw,72px)]">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-4 font-display text-[20px] font-semibold">
              LynxLogic
            </div>
            <p className="m-0 max-w-[38ch] text-[13.5px] leading-[1.7] text-white/65">
              Reliant Edge Software Solutions Pvt. Ltd.
              <br />
              9th Floor, Tower C, Logix Cyber Park,
              <br />
              Industrial Area Phase 2, Noida, U.P. 201309, India
              <br />
              <span className="text-white/85">Working with teams worldwide</span>
            </p>
          </div>

          <div className="flex gap-16 sm:gap-24">
            <div>
              <div className={columnLabel}>Explore</div>
              <div className="flex flex-col gap-3 text-[14.5px] text-white/80">
                {explore.map((link) => (
                  <a key={link.href} href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className={columnLabel}>Contact</div>
              <div className="flex flex-col gap-3 text-[14.5px] text-white/80">
                <a href="mailto:hello@lynxlogic.ai" className={linkClass}>
                  hello@lynxlogic.ai
                </a>
                <a href="tel:+919650658953" className={linkClass}>
                  +91 96506 58953
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[12.5px] text-white/60">
          © {year} Reliant Edge Software Solutions Private Limited. All rights
          reserved.
        </div>
      </div>

      {/* Watermark band — the ghost gets its own clear space below the
          content, so nothing overlaps it. Amber glow blooms behind it. */}
      <div aria-hidden="true" className="relative mt-[clamp(24px,4vw,48px)]">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[min(1200px,94%)] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(226,168,63,0.16), transparent 68%)",
            filter: "blur(38px)",
          }}
        />
        <div className="pointer-events-none flex select-none justify-center overflow-hidden pb-[clamp(8px,1.5vw,20px)]">
          <span className="lx-watermark">LynxLogic</span>
        </div>
      </div>
    </footer>
  );
}
