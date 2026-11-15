import { Reveal } from "@/components/Reveal";

interface Story {
  /** Named only with the client's written permission; otherwise a description, e.g. "A regional hospital network". */
  client: string;
  industry: string;
  problem: string;
  work: string;
  result: string;
}

// Real client stories only. This stays empty — and the section stays off the
// page — until the partners supply them. Never add invented stories.
const stories: Story[] = [];

export function ClientStories() {
  if (stories.length === 0) return null;

  return (
    <section id="stories">
      <Reveal className="lx-container py-[clamp(64px,8vw,120px)]">
        <div className="lx-eyebrow">Client stories</div>
        <h2 className="lx-h2 mt-4 max-w-[20ch]">What the work looked like.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {stories.map((story) => (
            <article
              key={story.client}
              className="flex flex-col rounded-[20px] border border-hairline bg-paper p-8"
            >
              <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-amber-deep">
                {story.industry}
              </div>
              <h3 className="m-0 mt-3 font-display text-[22px] font-medium tracking-[-0.015em]">
                {story.client}
              </h3>
              <p className="m-0 mt-4 text-[15px] leading-[1.6] text-slate">
                {story.problem}
              </p>
              <p className="m-0 mt-3 text-[15px] leading-[1.6] text-slate">
                {story.work}
              </p>
              <p className="m-0 mt-auto border-t border-hairline pt-5 font-display text-[18px] font-medium">
                {story.result}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
