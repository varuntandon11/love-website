import Link from 'next/link'

export default function Home() {
  return (
    <main className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <h2 className="text-xl font-romantic mb-2">Next Milestone</h2>
        <p className="text-sm mb-3">Start a countdown to our next big moment.</p>
        <Link className="btn" href="/countdown">Go to Countdown →</Link>
      </div>
      <div className="card">
        <h2 className="text-xl font-romantic mb-2">Memories</h2>
        <p className="text-sm mb-3">Upload and relive our photos together.</p>
        <Link className="btn" href="/memories">Open Memories →</Link>
      </div>
      <div className="card">
        <h2 className="text-xl font-romantic mb-2">Letters & Videos</h2>
        <p className="text-sm mb-3">All the things we made for each other.</p>
        <Link className="btn" href="/letters-videos">Open Collection →</Link>
      </div>
      <div className="card md:col-span-3">
        <h2 className="text-xl font-romantic mb-2">Daily Notes</h2>
        <p className="text-sm mb-3">Leave sweet little messages for each other every day.</p>
        <Link className="btn" href="/notes">Write a Note →</Link>
      </div>
    </main>
  )
}
