import { getPortfolioData } from '#/data/portfolio-data'
import { Button } from '#/components/ui/button'
import { ScrollReveal } from '#/components/shared/scroll-reveal'
import { useLocale } from '#/locales'
import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react'

// Section 05: Editorial Contact CTA
export function ContactSection() {
  const { locale, t } = useLocale()
  const data = getPortfolioData(locale)
  const publicSocials = data.socials.filter(
    (s) => s.name !== 'Email' && s.name !== 'WhatsApp',
  )

  return (
    <section
      id="contact"
      className="w-full py-20 border-t border-border bg-editorial-grid"
    >
      <div className="editorial-container">
        <ScrollReveal y={24}>
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2">
              <span className="size-1.5 bg-red shrink-0" />
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-red font-medium">
                {t.contact.indexLabel}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans tracking-[-0.03em] text-foreground leading-[1.08]">
              {t.contact.headingLead}{' '}
              <span className="font-serif italic font-normal text-red">
                {t.contact.headingAccent}
              </span>{' '}
              {t.contact.headingTail}
            </h2>

            <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              {t.contact.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="mailto:fauzantrisuladana@gmail.com"
                className="max-w-full"
              >
                <Button
                  variant="default"
                  size="lg"
                  className="gap-2 max-w-full px-4 sm:px-6 text-xs sm:text-sm"
                >
                  <Mail className="size-4 shrink-0" />
                  <span className="truncate">fauzantrisuladana@gmail.com</span>
                </Button>
              </a>

              <a
                href="https://wa.me/6285712216860"
                target="_blank"
                rel="noopener noreferrer"
                className="max-w-full"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 max-w-full px-4 sm:px-6 text-xs sm:text-sm"
                >
                  <MessageSquare className="size-4 text-red shrink-0" />
                  <span className="truncate">WhatsApp (+62 857 1221 6860)</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground shrink-0" />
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
        </ScrollReveal>
      </div>
    </section>
  )
}
