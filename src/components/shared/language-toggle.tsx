import { Button } from '#/components/ui/button'
import { Tooltip } from '#/components/ui/tooltip'
import { useLocale } from '#/locales'

// Editorial EN / ID language switcher
export function LanguageToggle({
  tooltipSide = 'bottom',
}: {
  tooltipSide?: 'top' | 'bottom'
}) {
  const { locale, toggleLocale, t } = useLocale()

  return (
    <Tooltip content={t.language.switchTooltip} side={tooltipSide} align="end">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={toggleLocale}
        aria-label={t.language.switchTooltip}
        className="h-9 px-2.5 font-mono text-[11px] uppercase tracking-wider gap-1"
      >
        <span
          className={
            locale === 'en'
              ? 'text-red font-bold'
              : 'text-muted-foreground font-normal'
          }
        >
          EN
        </span>
        <span className="text-border">/</span>
        <span
          className={
            locale === 'id'
              ? 'text-red font-bold'
              : 'text-muted-foreground font-normal'
          }
        >
          ID
        </span>
      </Button>
    </Tooltip>
  )
}
