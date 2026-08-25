import { Award, GraduationCap } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { MotionItem, MotionSection } from './MotionSection'

export function EducationAndCerts() {
  const { t } = useLanguage()

  return (
    <MotionSection className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <MotionItem>
            <h2 className="section-heading accent-bar">{t.education.heading}</h2>
            <p className="section-label mt-2">{t.education.label}</p>
          </MotionItem>

          <MotionItem>
            <article className="card mt-8">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border"
                  style={{ borderColor: 'var(--border)', background: 'var(--surface-muted)' }}
                >
                  <GraduationCap size={18} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-heading font-semibold">{t.education.data.school}</h3>
                  <p className="text-body mt-1 text-sm">{t.education.data.degree}</p>
                  <p className="text-subtle mt-2 text-sm">{t.education.data.period}</p>
                </div>
              </div>
            </article>
          </MotionItem>
        </div>

        <div>
          <MotionItem>
            <h2 className="section-heading accent-bar">{t.certifications.heading}</h2>
            <p className="section-label mt-2">{t.certifications.label}</p>
          </MotionItem>

          <MotionItem>
            <ul className="mt-8 space-y-3">
              {t.certifications.items.map((cert) => (
                <li
                  key={cert}
                  className="card text-body flex items-center gap-3 py-4 text-sm"
                >
                  <Award size={16} className="shrink-0 text-accent" />
                  {cert}
                </li>
              ))}
            </ul>
          </MotionItem>
        </div>
      </div>
    </MotionSection>
  )
}
