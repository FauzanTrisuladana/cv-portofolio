import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold font-sans">Portofolio &amp; CV</h1>
      <p className="text-muted-foreground mt-2 font-sans">
        Halaman telah direset dan siap dibangun ulang dari awal.
      </p>
    </div>
  )
}
