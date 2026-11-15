import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { GridBg } from "@/components/GridBg";

const cell = "bg-ink px-7 pb-9 pt-8";
const figure =
  "whitespace-nowrap font-display text-[clamp(40px,4vw,60px)] font-medium leading-none tracking-[-0.035em]";
const unit = "text-[0.42em] font-normal tracking-normal text-white/65";
const caption =
  "mt-4 font-mono text-[12px] uppercase tracking-[0.08em] text-white/65";

// The one dark band on the page. These three figures are illustrative until
// the partners supply measured ones — the label below must stay until then.
export function ProofBand() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0">
        <GridBg color="#ffffff" opacity={0.06} />
      </div>
      <div
        aria-hidden="true"
        className="absolute -right-[8%] -top-[45%] h-[560px] w-[560px] rounded-full bg-amber/20 blur-[120px]"
      />
      <Reveal className="lx-container relative py-[clamp(64px,8vw,112px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[12.5px] uppercase tracking-[0.18em] text-amber">
              What structure is worth
            </div>
            <h2 className="lx-h2 mt-4 max-w-[20ch]">
              Less noise shows up as time, simplicity and speed.
            </h2>
          </div>
          <p className="m-0 font-mono text-[11.5px] uppercase tracking-[0.08em] text-white/65">
            Illustrative engagement outcomes
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-white/10 bg-white/10 lg:grid-cols-3">
          <div className={cell}>
            <div className={figure}>
              ~<CountUp to={11} from={0} /> <span className={unit}>hrs</span>
            </div>
            <div className={caption}>Returned / person / week</div>
          </div>
          <div className={cell}>
            <div className={figure}>
              <CountUp to={1} from={9} /> <span className={unit}>system</span>
            </div>
            <div className={caption}>From 9 disconnected tools</div>
          </div>
          <div className={cell}>
            <div className={figure}>
              Days<span className="text-amber"> → </span>hrs
            </div>
            <div className={caption}>Time-to-service, measured</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
