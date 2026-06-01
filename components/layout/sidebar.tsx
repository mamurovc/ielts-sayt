'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import {
  CalendarDays, BookMarked, Headphones, BookOpen, PenLine, Mic,
  ClipboardList, Map, Trophy, Users, LogOut, ChevronRight,
  BookCheck, ShieldCheck, PanelLeftClose, PanelLeftOpen,
  MessageSquare, Moon, Sun, ChevronDown
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useTheme } from './theme-provider'
import { cn } from '@/lib/utils'

const navSections = [
  {
    items: [
      { href: '/today', label: 'Today', icon: CalendarDays },
      { href: '/study-plan', label: 'Study Plan', icon: BookMarked },
    ],
  },
  {
    label: 'Practice',
    items: [
      { href: '/listening', label: 'Listening', icon: Headphones },
      { href: '/reading', label: 'Reading', icon: BookOpen },
      { href: '/writing', label: 'Writing', icon: PenLine },
      { href: '/speaking', label: 'Speaking', icon: Mic },
    ],
  },
  {
    label: 'Learn',
    items: [
      { href: '/vocabulary', label: 'Vocabulary', icon: BookCheck },
    ],
  },
  {
    label: 'Progress',
    items: [
      { href: '/mock-exams', label: 'Mock Exams', icon: ClipboardList },
      { href: '/score-map', label: 'Score Map', icon: Map },
      { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    ],
  },
  {
    label: 'Community',
    items: [
      { href: '/community', label: 'Community', icon: Users },
    ],
  },
]

interface SidebarProps {
  user?: { email?: string; full_name?: string; is_admin?: boolean } | null
  collapsed: boolean
  onCollapse: (v: boolean) => void
}

function NavItem({ href, label, icon: Icon, collapsed, onClick }: {
  href: string; label: string; icon: React.ElementType
  collapsed: boolean; onClick: () => void
}) {
  const pathname = usePathname()
  const active = pathname === href || pathname.startsWith(href + '/')
  return (
    <li>
      <Link
        href={href}
        onClick={onClick}
        title={collapsed ? label : undefined}
        className={cn(
          'flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-150 group relative',
          collapsed ? 'px-2 py-2.5 justify-center' : 'px-3 py-2.5',
          active
            ? 'bg-white/10 text-white'
            : 'text-slate-400 hover:bg-white/7 hover:text-slate-200'
        )}
      >
        <Icon className={cn('w-4 h-4 flex-shrink-0', active ? 'text-white' : 'text-slate-400 group-hover:text-slate-200')} />
        {!collapsed && <span className="flex-1">{label}</span>}
        {!collapsed && active && <ChevronRight className="w-3.5 h-3.5 text-white/50" />}
        {collapsed && active && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-blue-400 rounded-r-full" />
        )}
      </Link>
    </li>
  )
}

export function Sidebar({ user, collapsed, onCollapse }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const { theme, toggle: toggleTheme } = useTheme()
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const initials = (user?.full_name || user?.email || 'U').slice(0, 2).toUpperCase()
  const displayName = user?.full_name || user?.email || 'Guest'

  const sidebarContent = (onMobileClose: () => void) => (
    <div className="flex flex-col h-full bg-[#0f1117]">
      {/* Hide/Show sidebar button */}
      <div className={cn('flex border-b border-white/8 py-3', collapsed ? 'flex-col items-center gap-2 px-2' : 'items-center px-3')}>
        {collapsed ? (
          /* Collapsed: logo icon only */
          <Link href="/" title="IELTSPro" className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-4 h-4 text-white" />
          </Link>
        ) : (
          /* Expanded: full logo */
          <Link href="/" className="flex items-center gap-2 flex-1 px-1 min-w-0">
            <div className="w-7 h-7 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-base text-white">
              IELTS<span className="gradient-text">Pro</span>
            </span>
          </Link>
        )}
        <button
          onClick={() => { onCollapse(!collapsed); onMobileClose() }}
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/8 transition-colors text-xs font-medium"
          title={collapsed ? 'Show sidebar' : 'Hide sidebar'}
        >
          {collapsed
            ? <PanelLeftOpen className="w-4 h-4" />
            : <><PanelLeftClose className="w-4 h-4" /><span>Hide sidebar</span></>
          }
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-5">
        {navSections.map((section, i) => (
          <div key={i}>
            {section.label && !collapsed && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-600">
                {section.label}
              </p>
            )}
            {section.label && collapsed && <div className="mx-2 mb-1 h-px bg-white/8" />}
            <ul className="space-y-0.5">
              {section.items.map(item => (
                <NavItem key={item.href} {...item} collapsed={collapsed} onClick={onMobileClose} />
              ))}
            </ul>
          </div>
        ))}

        {/* Admin */}
        {user?.is_admin && (
          <div>
            {!collapsed && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-violet-500">
                Admin
              </p>
            )}
            <ul className="space-y-0.5">
              <NavItem href="/admin" label="Dashboard" icon={ShieldCheck} collapsed={collapsed} onClick={onMobileClose} />
            </ul>
          </div>
        )}
      </nav>

      {/* Bottom actions */}
      <div className="border-t border-white/8 p-2 space-y-0.5">
        {/* Feedback */}
        <button
          onClick={() => setFeedbackOpen(true)}
          className={cn(
            'w-full flex items-center gap-3 rounded-xl text-sm text-slate-400 hover:text-slate-200 hover:bg-white/8 transition-colors py-2.5',
            collapsed ? 'justify-center px-2' : 'px-3'
          )}
          title={collapsed ? 'Feedback' : undefined}
        >
          <MessageSquare className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Feedback</span>}
        </button>

        {/* Dark / Light toggle */}
        <button
          onClick={toggleTheme}
          className={cn(
            'w-full flex items-center gap-3 rounded-xl text-sm text-slate-400 hover:text-slate-200 hover:bg-white/8 transition-colors py-2.5',
            collapsed ? 'justify-center px-2' : 'px-3'
          )}
          title={collapsed ? (theme === 'dark' ? 'Light mode' : 'Dark mode') : undefined}
        >
          {theme === 'dark'
            ? <Sun className="w-4 h-4 flex-shrink-0 text-yellow-400" />
            : <Moon className="w-4 h-4 flex-shrink-0" />
          }
          {!collapsed && <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>}
        </button>

        {/* User row */}
        {user && (
          <div className={cn(
            'flex items-center gap-2.5 rounded-xl py-2.5 transition-colors group hover:bg-white/8',
            collapsed ? 'justify-center px-2' : 'px-3'
          )}>
            <div className="w-7 h-7 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {initials}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{displayName}</p>
                {user.is_admin && <p className="text-[10px] text-violet-400 font-semibold">Admin</p>}
              </div>
            )}
            {!collapsed && (
              <button
                onClick={handleSignOut}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:text-red-400 text-slate-500"
                title="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col flex-shrink-0 sidebar-transition overflow-hidden',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        {sidebarContent(() => {})}
      </aside>

      {/* Mobile: hamburger trigger is in TopBar; overlay sidebar */}
      {mobileOpen && (
        <>
          <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="lg:hidden fixed inset-y-0 left-0 z-50 w-64 sidebar-transition">
            {sidebarContent(() => setMobileOpen(false))}
          </aside>
        </>
      )}

      {/* Feedback modal */}
      {feedbackOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl shadow-2xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}>
            <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--fg)' }}>Send Feedback</h3>
            <p className="text-sm mb-4" style={{ color: 'var(--muted)' }}>Help us improve IELTSPro</p>
            <textarea
              rows={4}
              placeholder="What's on your mind?"
              className="w-full rounded-xl border px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ background: 'var(--muted-bg)', borderColor: 'var(--card-border)', color: 'var(--fg)' }}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setFeedbackOpen(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--card-border)', color: 'var(--muted)' }}
              >
                Cancel
              </button>
              <button
                onClick={() => setFeedbackOpen(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white gradient-bg"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
