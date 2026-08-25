import { useLanguage } from '../context/LanguageContext'
import { personal } from '../data/portfolio'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer
      className="border-t px-6 py-8"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-subtle text-sm">
          © {year} {personal.name}. {t.footer.rights}
        </p>
        <p className="text-subtle text-sm">{t.footer.builtWith}</p>
      </div>
    </footer>
  )
}
