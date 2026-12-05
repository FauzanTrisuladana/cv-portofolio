import { portfolioData } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react'

// Section 05: Editorial Contact CTA
export function ContactSection() {
  const publicSocials = portfolioData.socials.filter(
    (s) => s.name !== 'Email' && s.name !== 'WhatsApp',
  )

  return (
    <section
      id="contact"
      className="w-full py-20 border-t border-border bg-editorial-grid"
    >
      <div className="editorial-container">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2">
            <span className="size-1.5 bg-red shrink-0" />
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-red font-medium">
              05 / DIRECT CHANNEL &amp; COLLABORATION
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans tracking-[-0.03em] text-foreground leading-[1.08]">
            Let&apos;s Build{' '}
            <span className="font-serif italic font-normal text-red">
              Structured, High-Impact
            </span>{' '}
            Systems.
          </h2>

          <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
            Open for Technical Project Management, System Architecture, and
            Full-Stack Engineering collaborations.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a href="mailto:fauzantrisuladana@gmail.com">
              <Button variant="default" size="lg" className="gap-2">
                <Mail className="size-4" />
                <span>fauzantrisuladana@gmail.com</span>
              </Button>
            </a>

            <a
              href="https://wa.me/6285712216860"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="gap-2">
                <MessageSquare className="size-4 text-red" />
                <span>WhatsApp (+62 857 1221 6860)</span>
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </Button>
            </a>
          </div>

          <div className="pt-6 border-t border-border flex flex-wrap items-center gap-6">
            {publicSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-red transition-colors"
              >
                <span>{social.name}</span>
                <ArrowUpRight className="size-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
