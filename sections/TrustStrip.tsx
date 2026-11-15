const industries = [
  "Healthcare",
  "Mining",
  "Public sector",
  "Logistics",
  "Finance",
];

// Industries only for now. Client logos go here once we have permission to
// show them — never placeholder or invented logos.
export function TrustStrip() {
  return (
    <div className="border-y border-hairline">
      <div className="lx-container flex flex-wrap items-center gap-x-[clamp(16px,3vw,44px)] gap-y-3 py-6 font-mono text-[12.5px] uppercase tracking-[0.08em] text-slate">
        <span className="text-ink">Built for operators in</span>
        {industries.map((name) => (
          <span
            key={name}
            className="inline-flex items-center gap-2.5 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-amber"
            />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
