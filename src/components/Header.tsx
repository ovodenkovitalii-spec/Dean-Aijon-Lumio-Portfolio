import { Download, Languages, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { personal } from '../data/portfolio'
import { navLinks } from '../i18n/translations'
import { useTheme } from '../hooks/useTheme'
import { Logo } from './Logo'

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const { language, t, toggleLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'site-header-scrolled' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="transition-opacity hover:opacity-80">
          <Logo size={34} />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-body text-sm transition-colors hover:text-accent"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={personal.resumeUrl}
            download={personal.resumeFileName}
            className="hidden items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-accent-light sm:inline-flex"
          >
            <Download size={14} />
            {t.resume.download}
          </a>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.language.switchTo}
            className="text-body inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors hover:text-accent"
          >
            <Languages size={16} />
            {language === 'en' ? t.language.fil : t.language.en}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.theme.switchToLight : t.theme.switchToDark}
            className="text-body rounded-lg p-2 transition-colors hover:text-accent"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.menu.close : t.menu.open}
            className="text-body rounded-lg p-2 transition-colors hover:text-accent md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t px-6 py-4 md:hidden"
          style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-body block text-sm transition-colors hover:text-accent"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
            <li>
              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-accent-light"
              >
                <Download size={16} />
                {t.resume.download}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
