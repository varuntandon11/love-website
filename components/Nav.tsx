'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const path = usePathname();
  const Item = ({href, children}:{href:string, children:React.ReactNode}) => (
    <Link className={`px-3 py-2 rounded-md ${path===href ? 'bg-white/60' : 'hover:bg-white/40'}`} href={href}>{children}</Link>
  );
  return (
    <nav className="flex gap-2 items-center justify-center my-6">
      <Item href="/">Home</Item>
      <Item href="/countdown">Countdown</Item>
      <Item href="/memories">Memories</Item>
      <Item href="/letters-videos">Letters & Videos</Item>
      <Item href="/notes">Daily Notes</Item>
    </nav>
  );
}
