import { portfolioData } from '#/data/portfolio-data'
import { Card, CardContent } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { SectionHeader } from '#/components/shared/section-header'

export function MediaShowcase() {
  return (
    <section id="showcase" className="w-full py-16 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Creative Portfolio"
          title="Digital Artwork, Branding &amp; Photography"
          description="A selection of creative media explorations including channel identity branding, landscape digital illustration, and documentary event photography."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.creativeShowcase.map((media) => (
            <Card
              key={media.id}
              className="overflow-hidden border border-border/80 group hover:border-red/40 transition-all duration-300"
            >
              <div className="relative aspect-16/9 overflow-hidden bg-neutral-900">
                <img
                  src={media.imageUrl}
                  alt={media.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute top-4 left-4">
                  <Badge variant="redSoft" className="text-xs">
                    {media.category}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6 space-y-2">
                <h3 className="font-sans font-bold text-lg text-foreground group-hover:text-red transition-colors">
                  {media.title}
                </h3>
                <p className="font-serif text-sm text-muted-foreground leading-relaxed">
                  {media.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
