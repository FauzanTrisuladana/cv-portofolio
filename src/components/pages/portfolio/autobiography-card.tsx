import { portfolioData } from '#/data/portfolio-data'
import { Card, CardContent } from '#/components/ui/card'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { SectionHeader } from '#/components/shared/section-header'
import { BookOpen, ExternalLink, Calendar, MapPin, Check } from 'lucide-react'

export function AutobiographyCard() {
  const book = portfolioData.featuredAutobiography

  return (
    <section
      id="autobiography"
      className="w-full py-16 border-t border-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Publications &amp; Memoir"
          title="Featured Autobiography: Perjalananku"
          description="A personal reflective memoir documenting life milestones, cultural heritage, and foundational upbringing."
        />

        <Card className="overflow-hidden border-2 border-border/80 shadow-md">
          <CardContent className="p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: 3D Book Cover Frame */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative group max-w-[280px] sm:max-w-[320px] w-full">
                  {/* Subtle 3D Book Shadow / Glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-red/30 to-amber-500/20 rounded-2xl blur-md opacity-50 group-hover:opacity-80 transition duration-500" />

                  {/* Book Cover Frame */}
                  <div className="relative rounded-xl overflow-hidden shadow-2xl border border-border/80 bg-neutral-950 aspect-[1630/2340] flex items-center justify-center">
                    {/* Front Cover Image */}
                    <img
                      src={book.coverImageUrl}
                      alt={book.title}
                      className="w-full h-full object-cover rounded-xl group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Book Details & Google Docs Link */}
              <div className="lg:col-span-8 space-y-5 text-left">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="redSoft">Autobiography</Badge>
                    <Badge variant="outline">{book.volume}</Badge>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-sans text-foreground">
                    {book.title}
                  </h3>
                  <p className="text-sm font-sans font-medium text-red">
                    By {book.author}
                  </p>
                </div>

                {/* Metadata Pills */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-muted-foreground pt-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-red" />
                    <span>Written in {book.writtenYear}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-red" />
                    <span>{book.writtenLocation}</span>
                  </div>
                </div>

                {/* Narrative Synopsis */}
                <p className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {book.synopsis}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 pt-2 border-t border-border/80">
                  <span className="text-xs uppercase font-sans font-bold tracking-wider text-foreground block">
                    Memoir Highlights:
                  </span>
                  <ul className="space-y-1.5">
                    {book.highlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-xs sm:text-sm font-sans text-muted-foreground"
                      >
                        <Check className="size-4 text-red shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Link to Google Docs */}
                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={book.googleDocsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button
                      variant="candFill"
                      size="default"
                      className="w-full sm:w-auto sm:h-12 sm:px-8 sm:text-base gap-2"
                    >
                      <BookOpen className="size-4 shrink-0" />
                      <span>Read on Google Docs</span>
                      <ExternalLink className="size-3.5 shrink-0" />
                    </Button>
                  </a>
                  <span className="text-xs font-sans text-muted-foreground">
                    Direct live document reading access.
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
