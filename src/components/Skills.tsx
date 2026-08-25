import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import type { SkillArea } from '../i18n/translations'
import { MotionItem, MotionSection } from './MotionSection'

function SkillCard({
  area,
  viewMore,
  viewLess,
}: {
  area: SkillArea
  viewMore: string
  viewLess: string
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="card group flex flex-col">
      <h3 className="text-heading text-lg font-semibold">{area.title}</h3>
      <p className="text-body mt-3 flex-1 text-sm leading-relaxed">{area.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {area.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          expanded ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-body text-sm leading-relaxed">{area.details}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {area.tags.map((tag) => (
              <span key={tag} className="tag-outline">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-light"
        aria-expanded={expanded}
      >
        {expanded ? viewLess : viewMore}
        <ChevronDown
          size={16}
          className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
        />
      </button>
    </article>
  )
}

export function Skills() {
  const { t } = useLanguage()

  return (
    <MotionSection id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <MotionItem>
          <h2 className="section-heading accent-bar">{t.skills.heading}</h2>
          <p className="section-label mt-2">{t.skills.label}</p>
        </MotionItem>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.skills.areas.map((area) => (
            <MotionItem key={area.title}>
              <SkillCard
                area={area}
                viewMore={t.skills.viewMore}
                viewLess={t.skills.viewLess}
              />
            </MotionItem>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
