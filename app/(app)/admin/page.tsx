import {
  Users, TrendingUp, ClipboardList, Activity,
  ArrowUp, ArrowDown, Minus, ShieldCheck, RefreshCw
} from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { bandScoreColor } from '@/lib/utils'

function Trend({ value }: { value: number }) {
  if (value > 0) return (
    <span className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
      <ArrowUp className="w-3.5 h-3.5" /> +{value}
    </span>
  )
  if (value < 0) return (
    <span className="flex items-center gap-1 text-red-500 text-sm font-medium">
      <ArrowDown className="w-3.5 h-3.5" /> {value}
    </span>
  )
  return <span className="flex items-center gap-1 text-slate-400 text-sm"><Minus className="w-3.5 h-3.5" /> 0</span>
}

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  // --- Parallel data fetch ---
  const [
    { count: totalUsers },
    { count: totalSessions },
    { data: activityRows },
    { data: topStudents },
    { data: recentSignups },
    { data: avgBandRows },
  ] = await Promise.all([
    // Total users
    supabase.from('profiles').select('*', { count: 'exact', head: true }),

    // Total practice sessions
    supabase.from('practice_results').select('*', { count: 'exact', head: true }),

    // Daily active users last 14 days
    supabase
      .from('user_activity')
      .select('activity_date')
      .gte('activity_date', new Date(Date.now() - 13 * 86400000).toISOString().slice(0, 10))
      .order('activity_date', { ascending: true }),

    // Top students by practice sessions
    supabase
      .from('practice_results')
      .select('user_id, band, skill, profiles(full_name, target_band)')
      .order('completed_at', { ascending: false })
      .limit(100),

    // Recent signups (last 7 days)
    supabase
      .from('profiles')
      .select('full_name, created_at, target_band')
      .order('created_at', { ascending: false })
      .limit(8),

    // Average band per skill
    supabase
      .from('practice_results')
      .select('skill, band'),
  ])

  // --- Process daily active users ---
  const today = new Date().toISOString().slice(0, 10)
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)

  const dailyMap: Record<string, number> = {}
  for (const row of activityRows || []) {
    const d = row.activity_date
    dailyMap[d] = (dailyMap[d] || 0) + 1
  }

  const last14Days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10)
    return { date: d, count: dailyMap[d] || 0 }
  })

  const activeToday = dailyMap[today] || 0
  const activeYesterday = dailyMap[yesterday] || 0
  const maxActivity = Math.max(...last14Days.map(d => d.count), 1)

  // --- Process top students ---
  const studentMap: Record<string, { name: string; sessions: number; bands: number[]; target: number | null }> = {}
  for (const r of topStudents || []) {
    if (!studentMap[r.user_id]) {
      const p = r.profiles as { full_name?: string; target_band?: number } | null
      studentMap[r.user_id] = {
        name: p?.full_name || 'Unknown',
        sessions: 0,
        bands: [],
        target: p?.target_band ?? null,
      }
    }
    studentMap[r.user_id].sessions++
    studentMap[r.user_id].bands.push(r.band)
  }

  const topList = Object.values(studentMap)
    .map(s => ({ ...s, avgBand: s.bands.reduce((a, b) => a + b, 0) / s.bands.length }))
    .sort((a, b) => b.sessions - a.sessions)
    .slice(0, 8)

  // --- Average band per skill ---
  const skillBands: Record<string, number[]> = {}
  for (const r of avgBandRows || []) {
    if (!skillBands[r.skill]) skillBands[r.skill] = []
    skillBands[r.skill].push(r.band)
  }
  const skillAvg = Object.entries(skillBands).map(([skill, bands]) => ({
    skill,
    avg: bands.reduce((a, b) => a + b, 0) / bands.length,
    count: bands.length,
  }))

  const overallAvg = skillAvg.length
    ? skillAvg.reduce((sum, s) => sum + s.avg, 0) / skillAvg.length
    : null

  const now = new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  return (
    <div className="min-h-full py-8 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-violet-600" />
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          </div>
          <p className="text-slate-400 text-sm flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" /> Last updated: {now}
          </p>
        </div>
        <Badge variant="info" className="px-3 py-1.5">Live data</Badge>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: 'Total Users',
            value: totalUsers ?? 0,
            icon: Users,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
            trend: null,
          },
          {
            label: 'Active Today',
            value: activeToday,
            icon: Activity,
            color: 'text-emerald-600',
            bg: 'bg-emerald-50',
            trend: activeToday - activeYesterday,
          },
          {
            label: 'Total Sessions',
            value: totalSessions ?? 0,
            icon: ClipboardList,
            color: 'text-violet-600',
            bg: 'bg-violet-50',
            trend: null,
          },
          {
            label: 'Avg Band Score',
            value: overallAvg ? overallAvg.toFixed(1) : '—',
            icon: TrendingUp,
            color: 'text-orange-600',
            bg: 'bg-orange-50',
            trend: null,
          },
        ].map(({ label, value, icon: Icon, color, bg, trend }) => (
          <Card key={label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                {trend !== null && <Trend value={trend} />}
              </div>
              <p className="text-3xl font-bold text-slate-900">{value}</p>
              <p className="text-sm text-slate-400 mt-1">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Daily activity chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Daily Active Users</h2>
                <span className="text-sm text-slate-400">Last 14 days</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-1.5 h-40">
                {last14Days.map(({ date, count }) => {
                  const isToday = date === today
                  const heightPct = maxActivity > 0 ? (count / maxActivity) * 100 : 0
                  const label = new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
                  return (
                    <div key={date} className="flex-1 flex flex-col items-center gap-1 group">
                      <span className="text-xs text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        {count}
                      </span>
                      <div className="w-full flex items-end" style={{ height: '120px' }}>
                        <div
                          className={`w-full rounded-t-lg transition-all duration-300 ${isToday ? 'gradient-bg' : 'bg-slate-100 group-hover:bg-blue-200'}`}
                          style={{ height: `${Math.max(heightPct, count > 0 ? 8 : 2)}%` }}
                        />
                      </div>
                      <span className={`text-[10px] ${isToday ? 'text-blue-600 font-semibold' : 'text-slate-400'} whitespace-nowrap`}>
                        {isToday ? 'Today' : label.split(' ')[0]}
                      </span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skill averages */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-bold text-slate-900">Avg Band by Skill</h2>
          </CardHeader>
          <CardContent>
            {skillAvg.length === 0 ? (
              <p className="text-slate-400 text-sm">No data yet</p>
            ) : (
              <div className="space-y-4">
                {skillAvg.map(({ skill, avg, count }) => (
                  <div key={skill}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-slate-700 capitalize">{skill}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">{count} sessions</span>
                        <span className={`text-base font-bold ${bandScoreColor(avg)}`}>{avg.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full gradient-bg rounded-full transition-all duration-500"
                        style={{ width: `${(avg / 9) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top students */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Most Active Students</h2>
              <Badge variant="default">{topList.length} shown</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {topList.length === 0 ? (
              <p className="text-slate-400 text-sm">No practice sessions yet</p>
            ) : (
              <div className="space-y-1">
                {topList.map((student, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                      ${i === 0 ? 'bg-yellow-100 text-yellow-700' : i === 1 ? 'bg-slate-100 text-slate-600' : i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-blue-50 text-blue-600'}`}>
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{student.name}</p>
                      <p className="text-xs text-slate-400">{student.sessions} sessions</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${bandScoreColor(student.avgBand)}`}>
                        {student.avgBand.toFixed(1)}
                      </p>
                      {student.target && (
                        <p className="text-xs text-slate-400">/ {student.target}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent signups */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Recent Signups</h2>
              <Badge variant="success">Last 8</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {(recentSignups || []).length === 0 ? (
              <p className="text-slate-400 text-sm">No users yet</p>
            ) : (
              <div className="space-y-1">
                {(recentSignups || []).map((u, i) => {
                  const joined = new Date(u.created_at).toLocaleDateString('en-GB', {
                    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                  })
                  const initials = (u.full_name || '?').slice(0, 2).toUpperCase()
                  return (
                    <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{u.full_name || 'Unknown'}</p>
                        <p className="text-xs text-slate-400">{joined}</p>
                      </div>
                      {u.target_band && (
                        <Badge variant="info" className="text-xs">Band {u.target_band}</Badge>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
