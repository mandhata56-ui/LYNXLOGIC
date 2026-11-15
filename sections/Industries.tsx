import { Reveal } from "@/components/Reveal";

const industries = [
  {
    name: "Healthcare",
    noise:
      "Referrals, approvals and discharge paperwork move by phone, fax and re-typing between systems.",
    structure:
      "Intake and approval steps are automated end to end, with clinicians signing off at the points that need judgment.",
  },
  {
    name: "Mining",
    noise:
      "Maintenance, shift and haulage data sit in separate systems, so problems surface late.",
    structure:
      "Equipment, maintenance and planning data are joined into one operational view, with the reporting around it automated.",
  },
  {
    name: "Public sector",
    noise:
      "Permits and citizen requests queue behind manual checks and paper files.",
    structure:
      "Case workflows are rebuilt with the audit trail built in, so every step is recorded and nothing waits on a missing file.",
  },
  {
    name: "Logistics",
    noise:
      "Orders, dispatch and invoicing are re-entered across tools, and exceptions are chased by phone.",
    structure:
      "Order, fleet and billing systems are integrated, and the routine exceptions between them are handled automatically.",
  },
  {
    name: "Finance",
    noise:
      "Reconciliations and compliance checks depend on spreadsheets and a few key people.",
    structure:
      "Checks and reconciliations run automatically and leave a reviewable record, while your team keeps the judgment calls.",
  },
];

const mobileLabel =
  "mb-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-amber-deep md:hidden";

export function Industries() {
  return (
    <section id="industries" className="bg-mist">
      <Reveal className="lx-container py-[clamp(64px,8vw,120px)]">
        <div className="lx-eyebrow">Industries</div>
        <h2 className="lx-h2 mt-4 max-w-[20ch]">
          The same problem, in five different industries.
        </h2>
        <p className="m-0 mt-5 max-w-[60ch] text-[17px] leading-[1.6] text-slate">
          Every sector has work that depends on re-keying, chasing and memory.
          Here is what that looks like in five of them, and what we do about
          it.
        </p>

        <div className="mt-12 overflow-hidden rounded-[20px] border border-hairline bg-paper">
          <div className="hidden grid-cols-[0.6fr_1fr_1fr] gap-10 border-b border-hairline px-9 py-4 font-mono text-[11.5px] uppercase tracking-[0.14em] text-slate md:grid">
            <span>Industry</span>
            <span>The noise</span>
            <span>The structure</span>
          </div>
          {industries.map((item) => (
            <div
              key={item.name}
              className="grid gap-x-10 gap-y-4 border-b border-hairline px-6 py-7 transition-colors last:border-b-0 hover:bg-mist/50 md:grid-cols-[0.6fr_1fr_1fr] md:px-9"
            >
              <h3 className="m-0 flex items-baseline gap-3 font-display text-[23px] font-medium tracking-[-0.015em]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 flex-none -translate-y-[3px] rounded-full bg-amber"
                />
                {item.name}
              </h3>
              <p className="m-0 text-[15px] leading-[1.6] text-slate">
                <span className={mobileLabel}>The noise</span>
                {item.noise}
              </p>
              <p className="m-0 text-[15px] leading-[1.6]">
                <span className={mobileLabel}>The structure</span>
                {item.structure}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
