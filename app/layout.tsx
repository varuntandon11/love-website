import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import PairGate from '@/components/PairGate'

export const metadata: Metadata = {
  title: 'Our Little Website',
  description: 'A subtle & romantic space just for us.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="max-w-5xl mx-auto px-4">
          <header className="text-center pt-10">
            <h1 className="text-4xl md:text-5xl font-script">Us, Forever</h1>
            <p className="mt-2 text-sm text-slate-600">A cozy home for our milestones, memories, and love notes.</p>
          </header>
          <Nav />
          <PairGate>
            {children}
          </PairGate>
          <footer className="text-center mt-16 mb-10 text-xs text-slate-500">Made with 💗</footer>
        </div>
      </body>
    </html>
  )
}
