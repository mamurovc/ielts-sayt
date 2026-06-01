'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, ChevronRight, Home } from 'lucide-react'

const pathLabels: Record<string, string> = {
  today: 'Today',
  'study-plan': 'Study Plan',
  listening: 'Listening',
  reading: 'Reading',
  writing: 'Writing',
  speaking: 'Speaking',
  vocabulary: 'Vocabulary',
  'mock-exams': 'Mock Exams',
  'score-map': 'Score Map',
  leaderboard: 'Leaderboard',
  community: 'Community',
  dashboard: 'Dashboard',
  admin: 'Admin',
  settings: 'Settings',
}

export function TopBar() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)

  const crumbs = segments.map((seg, i) => ({
    label: pathLabels[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1),
    href: '/' + segments.slice(0, i + 1).join('/'),
    isLast: i === segments.length - 1,
  }))

  return (
    <header className="h-12 flex-shrink-0 flex items-center justify-between px-4 border-b"
      style={{ background: 'var(--card)', borderColor: 'var(--card-border)' }}>
      {/* Logo */}
      <Link href="/today" className="flex items-center gap-2 font-bold text-base mr-4" style={{ color: 'var(--fg)' }}>
        <div className="w-6 h-6 gradient-bg rounded-md flex items-center justify-center flex-shrink-0">
          <BookOpen className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="hidden sm:block">IELTS<span className="gradient-text">Pro</span></span>
      </Link>

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 flex-1 min-w-0">
        <Link href="/today" className="flex items-center gap-1 text-sm hover:opacity-80 transition-opacity" style={{ color: 'var(--muted)' }}>
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:block">Home</span>
        </Link>
        {crumbs.map(({ label, href, isLast }) => (
          <span key={href} className="flex items-center gap-1">
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--muted)' }} />
            {isLast ? (
              <span className="text-sm font-semibold truncate" style={{ color: 'var(--fg)' }}>{label}</span>
            ) : (
              <Link href={href} className="text-sm hover:opacity-80 transition-opacity truncate" style={{ color: 'var(--muted)' }}>{label}</Link>
            )}
          </span>
        ))}
      </nav>
    </header>
  )
}
