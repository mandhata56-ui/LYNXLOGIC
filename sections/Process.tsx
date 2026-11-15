import { Reveal } from "@/components/Reveal";

const steps = [
  {
    no: "01",
    title: "Discovery",
    desc: "We sit with the people who actually run the process, not just the org chart, to find where time and accuracy are being lost.",
  },
  {
    no: "02",
    title: "Map the workflow",
    desc: "Every handoff, exception, and manual workaround gets documented into a single source of truth before a line of code is written.",
  },
  {
    no: "03",
    title: "Build & integrate",
    desc: "Automations and systems are built against the real workflow and wired into the tools your team already uses.",
  },
  {
    no: "04",
    title: "Handover & support",
    desc: "Your team gets full visibility, documentation that holds up, and a support line for when the process changes.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-mist">
      <Reveal className="lx-container py-[clamp(64px,8vw,120px)]">
        <div className="lx-eyebrow">Process</div>
        <h2 className="lx-h2 mt-4 max-w-[22ch]">
          How an engagement runs, start to finish.
        </h2>

        <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-hairline bg-hairline p-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st) => (
            <li key={st.no} className="min-h-[230px] bg-paper px-7 pb-9 pt-8">
              <span aria-hidden="true" className="block h-[3px] w-9 bg-amber" />
              <div className="mt-5 font-display text-[40px] font-medium leading-none tracking-[-0.03em]">
                {st.no}
              </div>
              <h3 className="m-0 mb-2.5 mt-6 font-display text-[20px] font-medium tracking-[-0.01em]">
                {st.title}
              </h3>
              <p className="m-0 text-[14.5px] leading-[1.6] text-slate">
                {st.desc}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
