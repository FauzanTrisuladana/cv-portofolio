import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, Mail } from 'lucide-react'
import { getExperienceBySlug } from '#/data/portfolio-data'
import { Badge } from '#/components/ui/badge'
import { getButtonClasses } from '#/components/ui/button'
import { SectionHeader } from '#/components/shared/section-header'

export const Route = createFileRoute('/pengalaman/$slug')({
  loader: ({ params }) => {
    const experience = getExperienceBySlug(params.slug)
    if (!experience) {
      throw notFound()
    }
    return { experience }
  },
  notFoundComponent: ExperienceNotFound,
  component: ExperienceDetailPage,
})

// Halaman Detail Pengalaman
function ExperienceDetailPage() {
  const { experience } = Route.useLoaderData()

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Navigasi Kembali */}
      <div className="pb-4">
        <Link
          to="/"
          className={getButtonClasses({
            variant: 'outline',
            size: 'sm',
            className: 'gap-1.5',
          })}
        >
          <ArrowLeft className="size-3.5" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>

      {/* Header Detail */}
      <header className="pb-6 border-b border-border space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h1 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-foreground">
            {experience.title}
          </h1>
          <span className="text-sm font-sans text-muted-foreground shrink-0">
            {experience.period}
          </span>
        </div>
        <p className="text-lg text-muted-foreground font-sans font-medium">
          {experience.role}
        </p>
      </header>

      {/* Ringkasan & Deskripsi */}
      {experience.summary && (
        <section className="space-y-2">
          <SectionHeader label="Ringkasan" />
          <p className="text-base md:text-lg font-serif text-foreground/90 leading-relaxed">
            {experience.summary}
          </p>
        </section>
      )}

      {/* Rincian Tanggung Jawab & Kontribusi */}
      {experience.responsibilities.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-border">
          <SectionHeader label="Tanggung Jawab & Kontribusi" />
          <ul className="list-disc list-inside space-y-2 text-foreground/90 font-serif">
            {experience.responsibilities.map((task, index) => (
              <li key={index} className="leading-relaxed">
                <span className="font-serif">{task}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Teknologi & Keahlian yang Digunakan */}
      <section className="space-y-3 pt-4 border-t border-border">
        <SectionHeader label="Keahlian & Perangkat yang Digunakan" />
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {/* Tautan Aksi (Jika ada live demo atau kontak) */}
      <section className="pt-6 border-t border-border flex flex-wrap gap-3">
        {experience.liveUrl && (
          <a
            href={experience.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={getButtonClasses({
              variant: 'primary',
              size: 'sm',
            })}
          >
            <span>Live Demo</span>
            <ExternalLink className="size-3.5 ml-1" />
          </a>
        )}
        {experience.repoUrl && (
          <a
            href={experience.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={getButtonClasses({
              variant: 'outline',
              size: 'sm',
            })}
          >
            <span>Repository</span>
            <ExternalLink className="size-3.5 ml-1" />
          </a>
        )}
        <a
          href="mailto:fauzantrisuladana@gmail.com"
          className={getButtonClasses({
            variant: 'outline',
            size: 'sm',
          })}
        >
          <Mail className="size-3.5 mr-1" />
          <span>Hubungi Mengenai Proyek Ini</span>
        </a>
      </section>
    </div>
  )
}

// Tampilan jika pengalaman tidak ditemukan
function ExperienceNotFound() {
  return (
    <div className="py-16 text-center space-y-4">
      <h2 className="text-2xl font-bold font-sans">
        Pengalaman Tidak Ditemukan
      </h2>
      <p className="text-muted-foreground font-serif">
        Halaman pengalaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <div>
        <Link
          to="/"
          className={getButtonClasses({
            variant: 'primary',
            size: 'sm',
          })}
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}
