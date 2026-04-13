import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";

const experiences = [
  {
    role: "Software Development Engineer Intern",
    company: "IAppSolutions",
    location: "New York, NY (Remote)",
    period: "September 2025 - December 2025",
    tags: ["GCP", "Cloud Run", "Docker", "FastAPI", "CI/CD", "JWT"],
    highlights: [
      "Built a serverless unified API platform on Google Cloud Platform (GCP) using Cloud Run, ensuring scalable video generation across multiple AI providers (Veo, Sora, Kling).",
      "Dockerized multi-agent Python applications (FastAPI) and implemented CI/CD workflows; managed container registries and orchestrated deployments to ensure consistent production environments.",
      "Implemented JWT authentication and integrated GCP Secret Manager to securely rotate and manage API credentials for user-specific infrastructure, adhering to security best practices.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Tiny Archives",
    location: "Oxnard, CA (Remote)",
    period: "June 2025 - August 2025",
    tags: ["Django", "React", "PDF Export", "Code Review"],
    highlights: [
      "Contributed to FACTool through structured PR workflow: wrote comprehensive PR descriptions, participated in code reviews, and tracked issues to maintain code quality standards.",
      "Developed and maintained features in Django and React stack, including PDF and HTML export of metadata-rich content.",
    ],
  },
  {
    role: "Project Trainee",
    company: "Arrow Company",
    location: "Ahmedabad, India",
    period: "January 2024 - May 2024",
    tags: ["React.js", "Vercel", "Render", "Dashboards", "Automation"],
    highlights: [
      "Reduced manual financial tracking effort by 80% through automation of income, expense recording, and budget alerts.",
      "Improved user engagement by 30% via interactive dashboards and real-time analytics using React.js.",
      "Achieved 99.9% uptime and low-latency user experience by deploying frontend on Vercel and backend services on Render.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "IAppSolutions",
    location: "Ahmedabad, India",
    period: "January 2023 - May 2023",
    tags: ["GPT-3", "AI", "SaaS", "Prompt Engineering"],
    highlights: [
      "Integrated GPT-3 API into a SaaS customer support dashboard, automating ticket resolution suggestions and reducing average response time by 25%.",
      "Engineered context-aware prompts to improve AI response accuracy for technical support queries, directly impacting customer satisfaction scores.",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-[var(--radius-card)] border border-white/10 bg-gradient-to-br from-[#08090d] via-[#0f1119] to-[#1f222c] p-10 shadow-[0_40px_70px_rgba(0,0,0,0.45)] dark:border-gray-800">
        <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-white/50">
          Episode 01 / The Engineer
        </p>
        <h1 className="mb-4 text-4xl font-semibold text-white md:text-5xl">
          About Shabad
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-white/70">
          NYU Computer Engineering grad student working across React/Next.js, AI tooling, and
          DevOps automation to help teams ship faster. I have delivered archival tooling, event
          check-in platforms, NFT labs, and ML pipelines. My stack spans Python, TypeScript,
          React/Next.js, FastAPI, Docker, and GCP. Outside client work I explore UI motifs and
          leveling systems for apps.
        </p>
      </section>

      {/* Work Experience */}
      <Section
        id="experience"
        eyebrow="Episode 02 / Career Log"
        title="Work Experience"
        subtitle="A timeline of roles where I shipped real things that mattered."
        className="dark:text-gray-400"
      >
        {/* Timeline */}
        <div className="mt-4 flex flex-col gap-6">
          {experiences.map((exp, idx) => (
            <div key={idx} className="flex gap-4 sm:gap-6">

              {/* Timeline Column */}
              <div className="relative flex flex-col items-center">
                {/* Connecting Line */}
                {idx !== experiences.length - 1 && (
                  <div className="absolute top-[33px] left-1/2 h-[calc(100%+24px)] w-[2px] -translate-x-1/2 bg-[#555] dark:bg-[#444]" />
                )}

                {/* Timeline dot */}
                <div className="relative z-10 mt-6 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#888] dark:bg-[#666]" />
                </div>
              </div>

              {/* Card Column */}
              <article className="group flex-1 rounded-[20px] border border-white/10 bg-gradient-to-br from-[#0d0e14] via-[#111318] to-[#1a1c24] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-white/20 hover:shadow-[0_25px_60px_rgba(0,0,0,0.55)]">
                {/* Header row */}
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-white">{exp.role}</h2>
                    <p className="mt-0.5 text-sm font-medium text-white/60">
                      {exp.company}
                      <span className="mx-2 text-white/20">·</span>
                      {exp.location}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-white/50">
                    {exp.period}
                  </span>
                </div>

                {/* Bullet points */}
                <ul className="mb-5 space-y-2">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/70">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/30" />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <Tag key={tag} variant="outline" size="sm">
                      {tag}
                    </Tag>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}