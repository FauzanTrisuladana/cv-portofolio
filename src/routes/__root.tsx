import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { HydrationFixScript } from '#/components/ui/hydration-fix'
import { ScrollToTop } from '#/components/shared/scroll-to-top'
import { Navbar } from '#/components/shared/navbar'
import { Footer } from '#/components/shared/footer'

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
          'Muhammad Fauzan Putra Trisuladana - Technical Project Manager & Web Developer',
      },
      {
        name: 'description',
        content:
          'Personal Portfolio & Curriculum Vitae of Muhammad Fauzan Putra Trisuladana. Technical Project Manager and Full-Stack Developer from Universitas Gadjah Mada.',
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
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
        <HydrationFixScript />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans bg-background text-foreground relative selection:bg-red-soft selection:text-red transition-colors"
      >
        {/* Sticky Top Navbar */}
        <Navbar />

        {/* Ambient Top-Right Trisula Watermark */}
        <div
          aria-hidden="true"
          className="fixed right-6 top-20 w-32 h-32 opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none z-0"
        >
          <img
            src="/trisula-emblem-logo.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        {/* Dynamic Route Content */}
        <main className="w-full flex-1 relative z-10">
          {children ? children : <Outlet />}
        </main>

        {/* Floating Scroll to Top Button */}
        <ScrollToTop />

        {/* Footer */}
        <Footer />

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
        <Scripts />
      </body>
    </html>
  )
}
