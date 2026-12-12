import { Plus } from 'lucide-react'
import { useState } from 'react'

import { TechBadge } from '#/components/ui/tech-badge'
import { resume } from '#/data/resume'
import type { ResumeExperience } from '#/data/resume'
import { stripRichMarkers } from '#/lib/rich-text'

type TimelineEntryProps = ResumeExperience & {
  defaultExpanded?: boolean
}

function TimelineEntry({
  slug,
  period,
  company,
  role,
  summary,
  highlights,
  technologies,
  defaultExpanded = false,
}: TimelineEntryProps) {
  const [expanded, setExpanded] = useState(defaultExpanded)

  const toggle = () => setExpanded((v) => !v)

  return (
    <article id={`experience-${slug}`} className="timeline-entry scroll-mt-24">
      <span className="timeline-dot" aria-hidden />
      <div className="site-card p-6">
        <button
          type="button"
          onClick={toggle}
          className="flex w-full items-start justify-between gap-4 rounded-md text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/40"
          aria-expanded={expanded}
          aria-controls={`experience-${slug}-details`}
        >
          <div className="flex-1">
            <p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
              {period}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
              {company}
              <span className="font-normal text-[var(--text-muted)]">
                {' '}
                — {role}
              </span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {summary}
            </p>
          </div>
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] text-[var(--accent-primary)] transition-colors"
            aria-hidden
          >
            <Plus
              className={`size-4 transition-transform ${expanded ? 'rotate-45' : ''}`}
            />
          </span>
        </button>

        {expanded ? (
          <div
            id={`experience-${slug}-details`}
            className="mt-4 border-t border-[var(--border)] pt-4"
          >
            <ul className="list-disc space-y-2 pl-5 text-sm text-[var(--text-muted)]">
              {highlights.map((highlight) => (
                <li key={highlight}>{stripRichMarkers(highlight)}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  )
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-20 py-16">
      <div className="page-wrap">
        <p className="section-label mb-3">Experience</p>
        <h2 className="section-title mb-8">Where I&apos;ve worked</h2>

        <div className="experience-timeline">
          {resume.experience.map((job, index) => (
            <TimelineEntry
              key={job.slug}
              {...job}
              defaultExpanded={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
