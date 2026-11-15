import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { GlyphFlow, GlyphConverge, GlyphResolve } from "@/components/ServiceGlyphs";

interface Service {
  no: string;
  slug: string;
  glyph: ReactNode;
  title: string;
  badge?: string;
  tagline: string;
  desc: string;
  points: string[];
}

const services: Service[] = [
  {
    no: "01",
    slug: "ai-automation",
    glyph: <GlyphFlow />,
    title: "AI Automation",
    tagline: "Give your team its week back.",
    desc: "The repetitive core of the job — data entry, approvals, handoffs between tools — runs itself, with people kept exactly where judgment matters.",
    points: [
      "Processes that keep running whether or not someone is watching them",
      "Built on the tools your team already uses, not a parallel system",
      "Human checkpoints where accuracy actually matters",
    ],
  },
  {
    no: "02",
    slug: "it-consulting",
    glyph: <GlyphConverge />,
    title: "IT Integration & Consulting",
    tagline: "Make your systems stop fighting.",
    desc: "Legacy platforms and patched-together infrastructure consolidated into architecture you can reason about — and scale without a rip-and-replace gamble.",
    points: [
      "Senior architecture — IT that supports growth instead of blocking it",
      "Vendor sprawl consolidated into a system you can reason about",
      "A migration path, not a rewrite",
    ],
  },
  {
    no: "03",
    slug: "public-sector",
    glyph: <GlyphResolve />,
    title: "Government & Public Sector",
    badge: "NEW · 2026",
    tagline: "Efficiency the public can see.",
    desc: "Measurable reductions in processing time, fewer points of failure, and service delivery that citizens can trust — with compliance built in from day one.",
    points: [
      "Compliance-grade audit trails from day one",
      "Citizen-facing workflows that cut wait times",
      "Procurement-ready documentation and handover",
    ],
  },
];

export function Services() {
  return (
    <section id="services">
      <Reveal className="lx-container py-[clamp(64px,8vw,120px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="lx-eyebrow">Services</div>
            <h2 className="lx-h2 mt-4 max-w-[18ch]">
              Three ways we bring structure to the noise.
            </h2>
          </div>
          <p className="m-0 max-w-[40ch] text-[17px] leading-[1.55] text-slate">
            Most engagements start with the first two. The public-sector
            practice is new for 2026.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((svc) => (
            <Link
              key={svc.no}
              href={`/services/${svc.slug}`}
              className="group flex min-h-[420px] flex-col rounded-[20px] border border-hairline bg-paper p-8 transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-[0_28px_60px_-30px_rgba(15,27,61,.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <div className="flex items-center justify-between">
                <div className="h-10">{svc.glyph}</div>
                {svc.badge && (
                  <span className="rounded-full bg-amber px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-ink">
                    {svc.badge}
                  </span>
                )}
              </div>
              <div className="mt-7 font-mono text-[13px] text-amber-deep">
                {svc.no}
              </div>
              <h3 className="m-0 mt-2 font-display text-[25px] font-medium tracking-[-0.015em]">
                {svc.title}
              </h3>
              <div className="mt-1.5 font-display text-[16px] font-medium text-amber-deep">
                {svc.tagline}
              </div>
              <p className="m-0 mt-4 text-[15px] leading-[1.6] text-slate">
                {svc.desc}
              </p>
              <ul className="m-0 mb-6 mt-5 flex list-none flex-col gap-[11px] p-0">
                {svc.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex gap-2.5 text-[14px] leading-[1.5] text-ink/85"
                  >
                    <span aria-hidden="true" className="flex-none text-amber-deep">
                      —
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              {/* Outcome numbers appear once, in the proof band, where they
                  carry their "illustrative" label. */}
              <div className="mt-auto flex items-center justify-between border-t border-hairline pt-5 text-[14px] font-semibold">
                <span>Explore this service</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
