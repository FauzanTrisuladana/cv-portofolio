import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { HydrationFixScript } from '#/components/ui/hydration-fix'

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
        title: 'Muhammad Fauzan Putra Trisuladana - Portfolio & CV',
      },
      {
        name: 'description',
        content:
          'Portofolio dan CV personal Muhammad Fauzan Putra Trisuladana - Web Developer & Multimedia Specialist.',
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
    <html lang="id" suppressHydrationWarning>
      <head>
        <HeadContent />
        <HydrationFixScript />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-serif bg-background text-foreground selection:bg-neutral-200 dark:selection:bg-neutral-800"
      >
        <main className="max-w-3xl mx-auto w-full px-6 py-12 md:py-20 flex-1">
          {children ? children : <Outlet />}
        </main>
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
