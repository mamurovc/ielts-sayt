'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from './sidebar'
import { TopBar } from './top-bar'
import { ThemeProvider } from './theme-provider'

interface AppShellProps {
  user: { email?: string; full_name?: string; is_admin?: boolean } | null
  children: React.ReactNode
}

export function AppShell({ user, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed')
    if (saved === 'true') setCollapsed(true)
  }, [])

  function handleCollapse(v: boolean) {
    setCollapsed(v)
    localStorage.setItem('sidebar-collapsed', String(v))
  }

  return (
    <ThemeProvider>
      <div className="flex h-full overflow-hidden">
        <Sidebar user={user} collapsed={collapsed} onCollapse={handleCollapse} />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}
