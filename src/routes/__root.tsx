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
          'Personal Portfolio & Curriculum Vitae of Muhammad Fauzan Putra Trisuladana. Technical Project Manager, Full-Stack Developer, and "Jack of All Trades" from Universitas Gadjah Mada.',
      },
    ],
    links: [
      {
        rel: 'icon',
        type: 'image/png',
        href: '/Trisula.png',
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
        <HydrationFixScript />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans bg-background text-foreground relative selection:bg-red-soft selection:text-red transition-colors"
      >
        {/* Ambient Top-Right Trisula Watermark */}
        <div
          aria-hidden="true"
          className="fixed right-4 top-10 w-36 h-36 opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none z-0"
        >
          <img
            src="/Trisula.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        {/* Dynamic Route Content (No Top Navbar, Replaced by Bottom Floating Scroll-to-Top) */}
        <main className="w-full flex-1 relative z-10">
          {children ? children : <Outlet />}
        </main>

        {/* Floating Scroll to Top Button with Integrated Theme Toggle */}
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
