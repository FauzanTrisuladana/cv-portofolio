import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ThemeToggle } from './theme-toggle'
import { LanguageToggle } from './language-toggle'
import { ScrollProgress } from './scroll-progress'
import { Button } from '#/components/ui/button'
import { Tooltip } from '#/components/ui/tooltip'
import { useLocale } from '#/locales'
import { FileText, ArrowUpRight, Menu, X } from 'lucide-react'

// Sticky top navigation with desktop links, language switcher, and mobile drawer
export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const { t } = useLocale()

  const navItems = [
    { code: '01', label: t.nav.projects, href: '/#projects' },
    { code: '02', label: t.nav.experience, href: '/#experience' },
    { code: '03', label: t.nav.stack, href: '/#stack' },
    { code: '04', label: t.nav.aboutMemoir, href: '/#about' },
    { code: '05', label: t.nav.contact, href: '/#contact' },
  ]

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md transition-colors">
      <div className="editorial-container h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Trisula Emblem + Identity */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/trisula-emblem-logo.png"
            alt="Trisula Emblem"
            className="w-7 h-7 object-contain shrink-0"
          />
          <span className="h-5 w-px bg-border hidden sm:block shrink-0" />
          <div className="flex flex-col min-w-0">
            <span className="font-sans font-bold text-sm text-foreground leading-tight tracking-tight group-hover:text-red transition-colors truncate">
              Fauzan Trisuladana
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hidden sm:block">
              {t.nav.subtitle}
            </span>
          </div>
        </Link>

        {/* Center/Right: Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-6 text-xs font-sans font-medium text-muted-foreground"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative hover:text-foreground transition-colors py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Download CV, Language Switcher, Theme Toggle & Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={t.nav.cvHref}
            download={t.nav.cvDownloadName}
            className="hidden sm:inline-flex"
            title={t.nav.downloadCvTitle}
          >
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <FileText className="size-3.5 text-red" />
              <span>{t.nav.downloadCv}</span>
              <ArrowUpRight className="size-3 text-muted-foreground" />
            </Button>
          </a>

          <LanguageToggle tooltipSide="bottom" />

          <ThemeToggle tooltipSide="bottom" />

          <div className="md:hidden">
            <Tooltip
              content={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              side="bottom"
              align="end"
            >
              <Button
                variant="outline"
                size="icon"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="size-4" />
                ) : (
                  <Menu className="size-4" />
                )}
              </Button>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-border bg-background"
          >
            <div className="editorial-container py-4 space-y-4">
              <nav
                aria-label="Mobile Navigation"
                className="divide-y divide-border border-y border-border"
              >
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3 text-sm font-sans font-medium text-foreground hover:text-red transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.code}
                    </span>
                  </a>
                ))}
              </nav>

              <a
                href={t.nav.cvHref}
                download={t.nav.cvDownloadName}
                className="block"
                onClick={() => setMobileOpen(false)}
              >
                <Button
                  variant="default"
                  size="default"
                  className="w-full gap-2"
                >
                  <FileText className="size-4" />
                  <span>{t.nav.downloadCvFull}</span>
                  <ArrowUpRight className="size-3.5" />
                </Button>
              </a>

              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground text-center">
                {t.nav.mobileFooter}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2px Reading Progress Hairline */}
      <ScrollProgress />
    </header>
  )
}
