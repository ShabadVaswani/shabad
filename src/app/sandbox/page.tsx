import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { XPBar } from "@/components/ui/xp-bar";
import { Tag } from "@/components/ui/tag";
import { Timeline } from "@/components/ui/timeline";

const sizeShowcase: { label: string; size: "sm" | "md" | "lg" }[] = [
  { label: "Small", size: "sm" },
  { label: "Medium", size: "md" },
  { label: "Large", size: "lg" },
];

const tagSamples = [
  { label: "React", variant: "solid" as const },
  { label: "Next.js", variant: "outline" as const },
  { label: "UI/UX", variant: "soft" as const },
];

const timelineItems = [
  {
    year: "2025",
    month: "JAN",
    title: "Launched the Sandbox",
    description:
      "Built an interactive component playground to iterate on UI building blocks rapidly.",
    type: "Builder",
  },
  {
    year: "2023",
    month: "SEP",
    title: "Joined Night City Labs",
    description:
      "Focused on immersive dashboards blending motion, anime energy, and strong UX systems.",
    location: "Remote",
    type: "Freelance",
  },
  {
    year: "2021",
    month: "APR",
    title: "Shipped Level 21",
    description:
      "Developed a design system for narrative-style product marketing pages.",
    type: "Milestone",
  },
];

export default function ComponentsShowcasePage() {
  return (
    <div className="flex min-h-[75vh] flex-col gap-6 rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-sm">
      <Section
        align="center"
        eyebrow="EPISODE 06 -- SANDBOX"
        title="UI Templates"
        subtitle="Temporary page to preview button, tag, and card treatments side-by-side."
      >
        <div className="space-y-6 rounded-3xl border border-border/60 bg-[#0b0e12] p-6 shadow-[0_28px_45px_rgba(5,5,5,0.45)]">
          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                Primary
              </span>
              <Button variant="primary" size="md" className="w-full md:w-auto">
                Primary CTA
              </Button>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                Secondary
              </span>
              <Button variant="secondary" size="md" className="w-full md:w-auto">
                Secondary CTA
              </Button>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                Featured
              </span>
              <Button variant="primary" size="lg" className="w-full md:w-auto">
                Featured CTA
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {sizeShowcase.map(({ label, size }) => (
              <div key={label} className="space-y-2 text-center">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                  {label}
                </span>
                <Button size={size} variant="primary" className="w-full">
                  {label} size
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        title="Tag Palette"
        eyebrow="Episode 06 -- Tags"
        subtitle="Solid, outline, and soft variants for skills, filters, and metadata."
      >
        <div className="flex flex-wrap gap-3">
          {tagSamples.map((tag) => (
            <Tag key={tag.label} variant={tag.variant} size="md">
              {tag.label}
            </Tag>
          ))}
        </div>
      </Section>

      <Section
        title="XP Progress"
        eyebrow="Episode 06 -- XP"
        subtitle="Sample XP bars for levels and focus areas."
      >
        <div className="space-y-4">
          <XPBar label="Level 23 -- Still leveling up" percent={78} />
          <XPBar label="Design Focus" percent={62} size="sm" />
        </div>
      </Section>

      <Section
        title="Case Study Card"
        eyebrow="Episode 06 -- Cards"
        subtitle="Dark mode treatment mixing tags and buttons."
      >
        <article className="space-y-3 rounded-[24px] border border-white/10 bg-gradient-to-br from-[#08090d] via-[#0f1015] to-[#1b1c22] p-6 shadow-[0_40px_70px_rgba(0,0,0,0.5)]">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.35em] text-muted/80">
            <span className="rounded-full bg-white/5 px-3 py-1 text-[0.6rem] font-semibold text-white">
              Case Study
            </span>
            <span className="text-[0.6rem] text-muted/70">EP.04</span>
          </div>
          <h3 className="text-2xl font-semibold text-white">
            Refining the Control Room
          </h3>
          <p className="text-sm text-muted/80">
            Card template showing how tags, buttons, and layout spacing work together. Drop
            your own content here later.
          </p>
          <div className="flex flex-wrap gap-2">
            <Tag variant="outline" size="sm">
              React
            </Tag>
            <Tag variant="soft" size="sm">
              Animation
            </Tag>
            <Tag variant="soft" size="sm">
              Product design
            </Tag>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button variant="primary" size="sm">
              View project
            </Button>
            <Button variant="secondary" size="sm">
              Live link
            </Button>
          </div>
        </article>
      </Section>

      <Section
        title="Story So Far"
        eyebrow="Episode 06 -- Timeline"
        subtitle="Timeline component preview with recent milestones."
      >
        <Timeline items={timelineItems} className="pt-4" />
      </Section>
    </div>
  );
}
