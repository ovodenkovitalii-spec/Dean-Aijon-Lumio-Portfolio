import { ExternalLink } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projectImages } from '../data/projectImages'
import { MotionItem, MotionSection } from './MotionSection'

export function Projects() {
  const { t } = useLanguage()

  return (
    <MotionSection id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <MotionItem>
          <h2 className="section-heading accent-bar">{t.projects.heading}</h2>
          <p className="section-label mt-2">{t.projects.label}</p>
        </MotionItem>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {t.projects.items.map((project) => (
            <MotionItem key={project.id}>
              <article className="card group flex h-full flex-col overflow-hidden p-0 transition-all hover:border-accent/40">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={projectImages[project.id]}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                    <h3 className="project-title">{project.title}</h3>
                    <ExternalLink
                      size={16}
                      className="text-subtle shrink-0 transition-colors group-hover:text-accent"
                    />
                  </div>

                  <p className="text-body flex-1 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </MotionItem>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
