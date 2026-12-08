import { getPortfolioData } from '#/data/portfolio-data'
import { Card } from '#/components/ui/card'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { useLocale } from '#/locales'
import { BookOpen, Check, ExternalLink } from 'lucide-react'

// Featured Autobiography Monograph Card ('Perjalananku', Volume 1, 2023)
export function AutobiographyCard() {
  const { locale, t } = useLocale()
  const book = getPortfolioData(locale).featuredAutobiography

  return (
    <Card id="memoir" className="p-6 sm:p-8">
      <div
        id="autobiography"
        className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
      >
        {/* Book Cover Slot */}
        <div className="sm:col-span-4 group">
          <div className="rounded-md border border-border overflow-hidden bg-card aspect-[1630/2340]">
            <img
              src={book.coverImageUrl}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              loading="lazy"
            />
          </div>
        </div>

        {/* Editorial Details */}
        <div className="sm:col-span-8 space-y-4 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="redSoft">{t.memoir.badge}</Badge>
            <Badge variant="mono">{book.writtenYear}</Badge>
          </div>

          <div className="space-y-1">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              {book.title}
            </h3>
            <p className="font-mono text-xs text-muted-foreground">
              {book.volume} &bull; {book.writtenLocation}
            </p>
          </div>

          <p className="font-serif text-sm text-muted-foreground leading-relaxed">
            {book.synopsis}
          </p>

          <ul className="space-y-1.5 pt-3 border-t border-border">
            {book.highlights.map((highlight, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-xs font-sans text-foreground/90"
              >
                <Check className="size-3.5 text-red shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <a
              href={book.googleDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="default" size="default" className="gap-2">
                <BookOpen className="size-4" />
                <span>{t.memoir.readOnDocs}</span>
                <ExternalLink className="size-3.5" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </Card>
  )
}
