import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { ThemeToggle } from './theme-toggle'
import { Button } from '#/components/ui/button'
import { Tooltip } from '#/components/ui/tooltip'
import { FileText, ArrowUpRight, Menu, X } from 'lucide-react'

interface NavItem {
  code: string
  label: string
  href: string
}

const NAV_ITEMS: NavItem[] = [
  { code: '01', label: 'Projects', href: '/#projects' },
  { code: '02', label: 'Experience', href: '/#experience' },
  { code: '03', label: 'Stack', href: '/#stack' },
  { code: '04', label: 'About & Memoir', href: '/#about' },
  { code: '05', label: 'Contact', href: '/#contact' },
]

// Sticky top navigation with desktop links and mobile drawer
export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md transition-colors">
      <div className="editorial-container h-16 flex items-center justify-between gap-4">
        {/* Left: Trisula Emblem + Identity */}
        <Link
          to="/"
          className="flex items-center gap-3 group shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/trisula-emblem-logo.png"
            alt="Trisula Emblem"
            className="w-7 h-7 object-contain"
          />
          <span className="h-5 w-px bg-border hidden sm:block" />
          <div className="flex flex-col">
            <span className="font-sans font-bold text-sm text-foreground leading-tight tracking-tight group-hover:text-red transition-colors">
              Fauzan Trisuladana
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hidden sm:block">
              TPM &amp; Full-Stack
            </span>
          </div>
        </Link>

        {/* Center/Right: Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-6 text-xs font-sans font-medium text-muted-foreground"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-foreground transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Download CV, Theme Toggle & Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <a
            href="/CV.pdf"
            download="CV.pdf"
            className="hidden sm:inline-flex"
            title="Download Official Curriculum Vitae (PDF)"
          >
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <FileText className="size-3.5 text-red" />
              <span>Download CV</span>
              <ArrowUpRight className="size-3 text-muted-foreground" />
            </Button>
          </a>

          <ThemeToggle tooltipSide="bottom" />

          <div className="md:hidden">
            <Tooltip
              content={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              side="bottom"
            >
              <Button
                variant="outline"
                size="icon"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={
                  mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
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
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="editorial-container py-4 space-y-4">
            <nav
              aria-label="Mobile Navigation"
              className="divide-y divide-border border-y border-border"
            >
              {NAV_ITEMS.map((item) => (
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
              href="/CV.pdf"
              download="CV.pdf"
              className="block"
              onClick={() => setMobileOpen(false)}
            >
              <Button variant="default" size="default" className="w-full gap-2">
                <FileText className="size-4" />
                <span>Download CV (PDF)</span>
                <ArrowUpRight className="size-3.5" />
              </Button>
            </a>

            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground text-center">
              Sleman, D.I. Yogyakarta • Available for TPM &amp; Engineering
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
