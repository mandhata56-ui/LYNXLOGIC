import Link from "next/link";
import { HeroMesh } from "@/components/HeroMesh";

export function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* Amber + coral glow, top right. The only large field of colour on the page. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="lx-glow lx-glow-amber" />
        <div className="lx-glow lx-glow-coral" />
      </div>

      {/* The mesh sits on the right and fades out toward the headline. On
          phones it is masked to the top-right corner so it stays off the copy. */}
      <div className="pointer-events-none absolute inset-y-0 left-[12%] right-0 z-0 opacity-70 max-md:[mask-image:radial-gradient(120%_70%_at_100%_0%,#000_22%,transparent_68%)] md:left-[38%] md:opacity-100">
        <HeroMesh className="block h-full w-full" />
      </div>

      <div className="lx-container relative z-[2] flex min-h-[clamp(520px,78vh,860px)] items-center py-[clamp(72px,10vw,140px)]">
        <div className="animate-rise max-w-[780px]">
          <div className="lx-eyebrow mb-7">
            AI automation · IT integration · Senior consulting
          </div>
          <h1 className="m-0 text-balance font-display text-[clamp(42px,6.6vw,88px)] font-medium leading-[1] tracking-[-0.035em]">
            We find the <span className="lx-mark">structure</span> hiding in the
            noise.
          </h1>
          <p className="mb-10 mt-7 max-w-[50ch] text-[clamp(17px,1.7vw,21px)] leading-[1.55] text-slate">
            Applied AI and senior IT consulting that turn your loudest, most
            manual processes into systems that simply run.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link href="/contact" className="lx-btn lx-btn-primary">
              Book a call →
            </Link>
            <Link href="/#process" className="lx-btn lx-btn-secondary">
              See how we work
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
