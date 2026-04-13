import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { Tooltip } from "@/components/ui/tooltip";

const featuredProjects = [
  {
    title: "FACTool // Tiny Archives",
    label: "Project",
    tags: ["Django", "React", "Archives", "Collaboration"],
    description:
      "Standards-based tooling for EAD compliant finding aids with PDF/HTML exports and smoother onboarding.",
    href: "",
    liveLink: "https://tinyarchives.com/",
  },
  {
    title: "Event Check-In Platform",
    label: "Project",
    tags: ["Next.js", "QR automation", "GCP", "Collaboration"],
    description:
      "Self-registration + QR workflows that moved 400 attendees through the lobby 70% faster.",
    href: "https://github.com/Akhil-Raj/gita-life-website",
    liveLink: "https://www.gitalifenyc.com/events",
  },
  {
    title: "Rarity.AI Lab",
    label: "Project",
    tags: ["AI", "Docker", "Ethers.js", "Collaboration"],
    description:
      "LLM assisted NFT creation blending Gemini visuals, Groq prompt refinement, and MetaMask transactions.",
    href: "https://github.com/Shrey12202/Rarity-AI",
    liveLink: "",
  },
];

const blogPosts = [
  {
    title: "Scaling MedAI on Chameleon Cloud",
    date: "Nov 2024",
    summary: "Notes on MLflow, FastAPI, and GitHub Actions powering chest X ray diagnostics.",
  },
  {
    title: "Event Ops in 300 Lines of Next.js",
    date: "Aug 2024",
    summary: "QR driven check in, GCP automation, and trimming lobby chaos by two thirds.",
  },
  {
    title: "Designing FACTool Onboarding",
    date: "Jun 2025",
    summary: "PostgreSQL migrations, better metadata imports, and archivist friendly UX.",
  },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="grid gap-10 rounded-[var(--radius-card)] border border-border bg-surface p-10 shadow-sm md:grid-cols-2 dark:bg-[#111111] dark:border-gray-800">
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold text-ink md:text-5xl dark:text-white">
              Shabad Vaswani<br />engineering calm software.
            </h1>
            <p className="text-base text-muted dark:text-gray-400">
              NYU Computer Engineering grad student working across React/Next.js, AI tooling, and
              DevOps automation to help teams ship faster.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button variant="secondary" size="lg" href="#featured">
              View projects
            </Button>
            <Button size="lg" href="#about">
              About me
            </Button>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="relative flex aspect-square w-full max-w-md items-center justify-center overflow-hidden rounded-[48px] bg-gradient-to-br from-[#08090d] via-[#0f1119] to-[#1f222c] shadow-[0_40px_70px_rgba(0,0,0,0.45)] dark:border dark:border-gray-800 dark:bg-black">
            <div className="absolute inset-6 rounded-[32px] border border-white/10" />
            <div className="absolute inset-12 rounded-[28px] border border-white/5" />
            <div className="space-y-2 text-center text-white/80">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Level 23</p>
              <h2 className="text-2xl font-semibold">Still leveling up.</h2>
              <p className="text-sm" style={{ color: '#E0E0E0' }}>
                Backend tactician, frontend stylist, automation nerd.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section
        id="featured"
        eyebrow="Episode 02 -- Featured Episodes"
        title="Selected projects"
        subtitle="Recent experiments and shipped work worth exploring."
        className="dark:text-gray-400"
      >
        <div className="space-y-6">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="space-y-3 rounded-[24px] border border-white/10 bg-gradient-to-br from-[#08090d] via-[#0f1015] to-[#1b1c22] p-6 shadow-[0_40px_70px_rgba(0,0,0,0.5)] dark:border-gray-800 dark:bg-black"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.35em] text-muted/80">
                <span className="rounded-full bg-white/5 px-3 py-1 text-[0.6rem] font-semibold text-white">
                  {project.label}
                </span>
                <span className="text-[0.6rem] text-muted/70">{project.title}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <p className="text-sm text-white/80">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag} variant="outline" size="sm">
                    {tag}
                  </Tag>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {!project.href ? (
                  <Tooltip text="Project code not available to view">
                    <Button variant="primary" size="sm" disabled>
                      View project
                    </Button>
                  </Tooltip>
                ) : (
                  <Button variant="primary" size="sm" href={project.href}>
                    View project
                  </Button>
                )}
                {!project.liveLink ? (
                  <Tooltip text="Live link not available">
                    <Button variant="secondary" size="sm" disabled>
                      Live link
                    </Button>
                  </Tooltip>
                ) : (
                  <Button variant="secondary" size="sm" href={project.liveLink}>
                    Live link
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="about"
        eyebrow="Episode 03 -- About"
        title="About Shabad"
        subtitle="I build backend systems, frontend interfaces, and automation pipelines that help teams move faster."
        className="dark:text-gray-400"
      >
        <div className="space-y-4">
          <p className="text-base text-muted dark:text-gray-400">
            I have delivered archival tooling, event check-in platforms, NFT labs, and ML pipelines.
            My stack spans Python, TypeScript, React/Next.js, FastAPI, Docker, and GCP. Outside
            client work I explore  UI motifs and leveling systems for apps.
          </p>
          <Button variant="primary" size="md" href="/about">
            Read my story
          </Button>
        </div>
      </Section>

      {/* <Section
        id="blog"
        eyebrow="Episode 04 -- Latest Log Entries"
        title="Latest articles"
        subtitle="Notes on ML, automation, and where design meets engineering."
        className="dark:text-gray-400"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.title}
              className="space-y-3 rounded-2xl border border-white/10 bg-gradient-to-br from-[#08090d] via-[#10121a] to-[#1c1f2a] p-5 shadow-[0_35px_60px_rgba(0,0,0,0.35)] dark:border-gray-800 dark:bg-black"
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-muted/80">
                {post.date}
              </p>
              <h3 className="text-lg font-semibold text-white">{post.title}</h3>
              <p className="text-sm text-white/80 dark:text-[#E0E0E0]">{post.summary}</p>
              <Button variant="subtle" size="sm" href="/blog">
                Read entry
              </Button>
            </article>
          ))}
        </div>
      </Section> */}
    </div>
  );
}
