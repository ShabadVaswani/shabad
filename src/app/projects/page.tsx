import { Tag } from "@/components/ui/tag";

export default function ProjectsPage() {
  return (
    <section className="flex min-h-[60vh] flex-col gap-8 rounded-[var(--radius-card)] border border-border bg-surface p-10 shadow-sm">
      <div className="space-y-2">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-muted">
          Tag system review
        </p>
        <h1 className="text-3xl font-semibold text-ink">Projects page</h1>
        <p className="text-sm text-muted">
          Quick preview of solid, outline, and soft variants in different sizes.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
            Solid
          </h2>
          <div className="flex flex-wrap gap-3">
            <Tag variant="solid" size="sm">
              React
            </Tag>
            <Tag variant="solid" size="md">
              Next.js
            </Tag>
            <Tag variant="solid" size="md">
              UI/UX
            </Tag>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
            Outline
          </h2>
          <div className="flex flex-wrap gap-3">
            <Tag variant="outline" size="sm">
              Accessibility
            </Tag>
            <Tag variant="outline" size="md">
              Performance
            </Tag>
            <Tag variant="outline" size="md">
              Design systems
            </Tag>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.4em] text-muted">
            Soft
          </h2>
          <div className="flex flex-wrap gap-3">
            <Tag variant="soft" size="sm">
              Motion
            </Tag>
            <Tag variant="soft" size="md">
              Storytelling
            </Tag>
            <Tag variant="soft" size="md">
              Case studies
            </Tag>
          </div>
        </div>
      </div>
    </section>
  );
}
