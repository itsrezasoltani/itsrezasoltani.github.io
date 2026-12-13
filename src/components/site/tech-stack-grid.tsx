import { TechBadge } from '#/components/ui/tech-badge'
import { resume } from '#/data/resume'

const categoryLabels: Record<keyof typeof resume.skills, string> = {
  backend: 'Backend',
  frontend: 'Frontend',
  databases: 'Databases',
  architecture: 'Architecture',
  messaging: 'Messaging & Streaming',
  devops: 'DevOps & Cloud',
  performance: 'Performance Optimization',
  testing: 'Testing & Security',
  programming: 'Programming',
}

export function TechStackGrid() {
  const entries = Object.entries(resume.skills) as [
    keyof typeof resume.skills,
    string[],
  ][]

  return (
    <section className="py-12">
      <div className="page-wrap">
        <p className="section-label mb-2">Tech Stack</p>
        <h2 className="section-title mb-5">Technologies I work with</h2>

        <div className="site-card grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([key, items]) => (
            <div key={key} className="min-w-0">
              <h3 className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
                {categoryLabels[key]}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {items.map((skill) => (
                  <TechBadge key={skill} name={skill} className="px-2 py-0.5" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
