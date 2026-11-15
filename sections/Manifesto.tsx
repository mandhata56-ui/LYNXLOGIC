import { Reveal } from "@/components/Reveal";
import { GridBg } from "@/components/GridBg";

export function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-mist">
      <div aria-hidden="true" className="absolute inset-0">
        <GridBg color="#0f1b3d" opacity={0.07} />
      </div>
      <Reveal className="lx-container relative grid gap-10 py-[clamp(64px,8vw,120px)] lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
        <div>
          <div className="lx-eyebrow">Our premise</div>
          <h2 className="mt-6 max-w-[17ch] font-display text-[clamp(32px,4.6vw,64px)] font-medium leading-[1.04] tracking-[-0.03em]">
            Every business already contains the system it needs.
          </h2>
        </div>
        <div>
          <p className="m-0 max-w-[50ch] text-[clamp(17px,1.6vw,20px)] leading-[1.6] text-slate">
            It&rsquo;s buried under manual work, dead tools, and knowledge that
            lives in one person&rsquo;s head. Our job is to find it — and make
            it run without them.
          </p>
          <div className="mt-7 font-mono text-[12.5px] uppercase tracking-[0.06em] text-slate">
            — The LynxLogic thesis
          </div>
        </div>
      </Reveal>
    </section>
  );
}
