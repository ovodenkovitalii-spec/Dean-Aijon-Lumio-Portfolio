import { Briefcase } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { MotionItem, MotionSection } from './MotionSection'

export function Experience() {
  const { t } = useLanguage()

  return (
    <MotionSection id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <MotionItem>
          <h2 className="section-heading accent-bar">{t.experience.heading}</h2>
          <p className="section-label mt-2">{t.experience.label}</p>
        </MotionItem>

        <div className="relative mt-12 space-y-8">
          <div
            className="absolute bottom-0 left-[19px] top-0 hidden w-px sm:block"
            style={{ background: 'var(--border)' }}
          />

          {t.experience.items.map((job) => (
            <MotionItem key={`${job.company}-${job.period}`}>
              <article className="relative sm:pl-12">
                <div
                  className="absolute left-0 top-1 hidden h-10 w-10 items-center justify-center rounded-full border sm:flex"
                  style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
                >
                  <Briefcase size={16} className="text-accent" />
                </div>

                <div className="card">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-heading text-lg font-semibold">{job.role}</h3>
                      <p className="mt-1 text-accent">{job.company}</p>
                    </div>
                    <div className="text-subtle text-right text-sm">
                      <p>{job.period}</p>
                      <p>{job.location}</p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {job.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-body flex gap-3 text-sm leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </MotionItem>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
