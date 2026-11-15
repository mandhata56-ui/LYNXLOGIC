import { Reveal } from "@/components/Reveal";

const diffs = [
  {
    no: "01",
    title: "Senior people, every engagement.",
    desc: "No juniors learning on your budget. The person in the room has shipped this before and owns the outcome.",
  },
  {
    no: "02",
    title: "Your stack, not ours.",
    desc: "We automate on the tools you already run. No parallel system, no rip-and-replace, no lock-in.",
  },
  {
    no: "03",
    title: "Process before software.",
    desc: "Discovery and mapping come first, always. We don't automate a mess — we remove it, then build.",
  },
  {
    no: "04",
    title: "Built to outlive us.",
    desc: "Documentation and handover that still make sense long after the engagement ends and the process changes.",
  },
];

export function WhyUs() {
  return (
    <section id="why">
      <Reveal className="lx-container py-[clamp(64px,8vw,120px)]">
        <div className="grid grid-cols-1 items-start gap-[clamp(32px,5vw,80px)] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28">
            <div className="lx-eyebrow">Why LynxLogic</div>
            <h2 className="lx-h2 mt-4 max-w-[15ch]">
              The difference is who&rsquo;s in the room.
            </h2>
            <p className="m-0 mt-5 max-w-[42ch] text-[17px] leading-[1.6] text-slate">
              Automation is a commodity now. Judgment isn&rsquo;t. Here&rsquo;s
              what you actually get when you work with us.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-hairline bg-hairline sm:grid-cols-2">
            {diffs.map((d) => (
              <div key={d.no} className="min-h-[200px] bg-paper px-7 pb-8 pt-7">
                <div className="mb-5 font-mono text-[12.5px] text-amber-deep">
                  {d.no}
                </div>
                <h3 className="m-0 mb-2.5 font-display text-[20px] font-medium leading-[1.2] tracking-[-0.01em]">
                  {d.title}
                </h3>
                <p className="m-0 text-[14.5px] leading-[1.6] text-slate">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
