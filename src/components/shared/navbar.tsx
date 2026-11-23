import { ThemeToggle } from './theme-toggle'
import { Button } from '#/components/ui/button'
import { FileText, ArrowUpRight } from 'lucide-react'

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/80 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group cursor-pointer"
          title="Back to top"
        >
          <img
            src="/Trisula.png"
            alt="Trisula Emblem"
            className="w-7 h-7 object-contain group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <span className="font-sans font-bold text-sm sm:text-base text-foreground leading-tight group-hover:text-red transition-colors">
              Fauzan Trisuladana
            </span>
            <span className="text-[10px] font-sans text-muted-foreground hidden sm:block">
              Technical Project Manager &amp; Developer
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-6 text-xs font-sans font-medium text-muted-foreground"
        >
          <a
            href="#about"
            className="hover:text-red transition-colors cursor-pointer py-1"
          >
            About &amp; Skills
          </a>
          <a
            href="#projects"
            className="hover:text-red transition-colors cursor-pointer py-1"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="hover:text-red transition-colors cursor-pointer py-1"
          >
            Experience
          </a>
          <a
            href="#technologies"
            className="hover:text-red transition-colors cursor-pointer py-1"
          >
            Stack &amp; Tools
          </a>
          <a
            href="#autobiography"
            className="hover:text-red transition-colors cursor-pointer py-1"
          >
            Publications
          </a>
          <a
            href="#contact"
            className="hover:text-red transition-colors cursor-pointer py-1"
          >
            Contact
          </a>
        </nav>

        {/* Right: Actions (Theme Toggle & Download CV) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <a
            href="/cv-fauzan-trisuladana.pdf"
            download="CV_Muhammad_Fauzan_Putra_Trisuladana.pdf"
            className="cursor-pointer"
            title="Download Official Curriculum Vitae (PDF)"
          >
            <Button variant="candFill" size="sm" className="gap-1.5 text-xs">
              <FileText className="size-3.5" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
              <ArrowUpRight className="size-3 opacity-70 hidden sm:inline" />
            </Button>
          </a>
        </div>
      </div>
    </header>
  )
}
