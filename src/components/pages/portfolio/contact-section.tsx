import { Card, CardContent } from '#/components/ui/card'
import { Button } from '#/components/ui/button'
import { Mail, MessageSquare, ArrowUpRight } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-16 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="relative overflow-hidden border-2 border-red/30 bg-gradient-to-br from-card via-card to-red-soft/30 shadow-lg">
          {/* Subtle Watermark Silhouette */}
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-10 w-64 h-64 opacity-5 pointer-events-none select-none"
          >
            <img
              src="/trisula-emblem-logo.png"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>

          <CardContent className="p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-soft text-red text-xs font-sans font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-red animate-ping" />
              <span>Let&apos;s Build Together</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-sans text-foreground tracking-tight">
              Ready to Discuss Software Engineering, Media Projects, or
              Collaborations?
            </h2>

            <p className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed">
              Whether you represent an innovative tech organization, an
              open-source initiative, or a community project seeking technical
              and creative execution, my inbox is always open.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="mailto:fauzantrisuladana@gmail.com"
                className="cursor-pointer"
              >
                <Button variant="candFill" size="lg" className="gap-2">
                  <Mail className="size-4" />
                  <span>Send an Email</span>
                </Button>
              </a>
              <a
                href="https://wa.me/6285712216860"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer"
              >
                <Button variant="candOutline" size="lg" className="gap-2">
                  <MessageSquare className="size-4" />
                  <span>WhatsApp Message</span>
                  <ArrowUpRight className="size-4" />
                </Button>
              </a>
            </div>

            <p className="text-xs font-sans text-muted-foreground pt-4">
              Direct contacts:{' '}
              <span className="text-foreground font-medium">
                fauzantrisuladana@gmail.com
              </span>{' '}
              &bull;{' '}
              <span className="text-foreground font-medium">
                +62 857 1221 6860
              </span>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
