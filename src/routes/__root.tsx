import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import {
  HydrationFixScript,
  PreHydrationCleanScript,
} from '#/components/ui/hydration-fix'
import { ScrollToTop } from '#/components/shared/scroll-to-top'
import { Navbar } from '#/components/shared/navbar'
import { Footer } from '#/components/shared/footer'
import { LocaleProvider } from '#/locales'
import { MotionConfig } from 'motion/react'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title:
          'Muhammad Fauzan Putra Trisuladana — Technical Project Manager & Full-Stack Engineer',
      },
      {
        name: 'description',
        content:
          'Editorial engineering portfolio & curriculum vitae of Muhammad Fauzan Putra Trisuladana. Technical Project Manager and Full-Stack Engineer at Universitas Gadjah Mada.',
      },
      // Open Graph Meta Tags
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:site_name',
        content: 'Muhammad Fauzan Putra Trisuladana',
      },
      {
        property: 'og:title',
        content:
          'Muhammad Fauzan Putra Trisuladana - Technical Project Manager & Web Developer',
      },
      {
        property: 'og:description',
        content:
          'Portfolio & Case Studies of Technical Project Management and Full-Stack Engineering from Universitas Gadjah Mada.',
      },
      {
        property: 'og:image',
        content: 'https://cv-portofolio-nine.vercel.app/og-preview.png',
      },
      {
        property: 'og:url',
        content: 'https://cv-portofolio-nine.vercel.app/',
      },
      // Twitter Card Meta Tags
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content:
          'Muhammad Fauzan Putra Trisuladana - Technical Project Manager & Web Developer',
      },
      {
        name: 'twitter:description',
        content:
          'Portfolio & Case Studies of Technical Project Management and Full-Stack Engineering from Universitas Gadjah Mada.',
      },
      {
        name: 'twitter:image',
        content: 'https://cv-portofolio-nine.vercel.app/og-preview.png',
      },
    ],
    links: [
      {
        rel: 'icon',
        type: 'image/png',
        href: '/trisula-emblem-logo.png',
      },
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <HeadContent />
        <HydrationFixScript />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans bg-background text-foreground relative selection:bg-red-soft selection:text-red transition-colors"
      >
        <MotionConfig reducedMotion="user">
          <LocaleProvider>
            {/* Sticky Top Navbar */}
            <Navbar />

            {/* Dynamic Route Content */}
            <main className="w-full min-w-0 flex-1 relative z-10">
              {children ? children : <Outlet />}
            </main>

            {/* Floating Scroll to Top Button */}
            <ScrollToTop />

            {/* Footer */}
            <Footer />
          </LocaleProvider>
        </MotionConfig>

        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <PreHydrationCleanScript />
        <Scripts />
      </body>
    </html>
  )
}
