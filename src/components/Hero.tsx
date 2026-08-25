import { motion } from 'framer-motion'
import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { personal } from '../data/portfolio'
import { LinkedInIcon } from './LinkedInIcon'
import { ProfilePhoto } from './ProfilePhoto'
import { WhatsAppIcon } from './WhatsAppIcon'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-6 pb-20 pt-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -left-32 bottom-1/4 h-80 w-80 rounded-full bg-accent/8 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm font-medium uppercase tracking-widest text-accent"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t.hero.greeting}
            <br />
            <span className="text-body">
              {t.hero.rolePrefix} {t.hero.title}.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-body mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
          >
            {t.hero.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
            >
              {t.hero.viewWork}
              <ArrowDown size={16} />
            </a>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card lg:min-w-[300px]"
        >
          <div className="mb-6 flex flex-col items-center text-center">
            <ProfilePhoto className="h-28 w-28 border-2 border-accent/30" />
            <p className="text-heading mt-4 text-lg font-semibold">{personal.name}</p>
            <p className="text-subtle text-sm">{t.hero.title}</p>
          </div>

          <ul className="text-body space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>{personal.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-accent" />
              <a
                href={`mailto:${personal.email}`}
                className="transition-colors hover:text-accent"
              >
                {personal.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <WhatsAppIcon size={16} className="mt-0.5 shrink-0 text-accent" />
              <a
                href={personal.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {personal.whatsapp}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <LinkedInIcon size={16} className="mt-0.5 shrink-0 text-accent" />
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {personal.linkedinHandle}
              </a>
            </li>
          </ul>
        </motion.aside>
      </div>
    </section>
  )
}
