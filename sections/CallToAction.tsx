import Link from "next/link";
import { GridBg } from "@/components/GridBg";

export function CallToAction() {
  return (
    <section id="contact" className="lx-container py-[clamp(56px,7vw,104px)]">
      <div className="relative overflow-hidden rounded-[28px] bg-amber px-[clamp(28px,6vw,80px)] py-[clamp(52px,7vw,96px)] text-center">
        <div aria-hidden="true" className="absolute inset-0">
          <GridBg color="#0f1b3d" opacity={0.1} />
        </div>
        <div className="relative">
          <h2 className="mx-auto max-w-[19ch] font-display text-[clamp(30px,4.6vw,60px)] font-medium leading-[1.04] tracking-[-0.03em]">
            Ready to find the structure in your own noise?
          </h2>
          <p className="mx-auto mb-9 mt-5 max-w-[52ch] text-[clamp(16px,1.6vw,19px)] leading-[1.6] text-ink/85">
            Tell us what&rsquo;s slowing you down. We&rsquo;ll tell you what it
            would take to fix it — no obligation, no sales theater.
          </p>
          <Link href="/contact" className="lx-btn lx-btn-dark px-[30px] py-[17px] text-[16px]">
            Book a call →
          </Link>
        </div>
      </div>
    </section>
  );
}
