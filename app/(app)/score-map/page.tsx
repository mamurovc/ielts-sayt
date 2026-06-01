import { Map, BookOpen, Headphones, PenLine, Mic, TrendingUp } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { bandScoreColor } from '@/lib/utils'

const bandDescriptors: Record<number, string> = {
  9: 'Expert', 8: 'Very Good', 7: 'Good', 6: 'Competent', 5: 'Modest', 4: 'Limited',
}

function getBandLabel(band: number) {
  const floor = Math.floor(band)
  return bandDescriptors[floor] ?? 'Limited'
}

const skills = [
  { key: 'listening', label: 'Listening', icon: Headphones, color: 'text-violet-500', bg: 'bg-violet-50', accent: '#8b5cf6' },
  { key: 'reading', label: 'Reading', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', accent: '#3b82f6' },
  { key: 'writing', label: 'Writing', icon: PenLine, color: 'text-emerald-500', bg: 'bg-emerald-50', accent: '#10b981' },
  { key: 'speaking', label: 'Speaking', icon: Mic, color: 'text-orange-500', bg: 'bg-orange-50', accent: '#f97316' },
]

const bandScale = [9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4]

export default async function ScoreMapPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('target_band')
    .eq('id', user!.id)
    .single()

  const { data: results } = await supabase
    .from('practice_results')
    .select('skill, band, completed_at')
    .eq('user_id', user!.id)
    .order('completed_at', { ascending: false })

  const skillBands: Record<string, number> = {}
  const skillHistory: Record<string, number[]> = {}

  for (const r of results || []) {
    if (!skillBands[r.skill]) skillBands[r.skill] = r.band
    if (!skillHistory[r.skill]) skillHistory[r.skill] = []
    skillHistory[r.skill].push(r.band)
  }

  const overallBand = skills.every(s => skillBands[s.key])
    ? (skills.reduce((sum, s) => sum + skillBands[s.key], 0) / 4)
    : null

  return (
    <div className="min-h-full py-8 px-4 sm:px-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Score Map</h1>
        <p className="text-slate-500 mt-1">Visualise your progress across all four skills</p>
      </div>

      {/* Overall band */}
      <Card className="mb-8 gradient-bg text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-200" />
                <span className="text-blue-100 text-sm font-medium">Overall Band Score</span>
              </div>
              <p className="text-6xl font-bold">
                {overallBand ? overallBand.toFixed(1) : '—'}
              </p>
              {overallBand && (
                <p className="text-blue-200 mt-1">{getBandLabel(overallBand)} User</p>
              )}
            </div>
            {profile?.target_band && overallBand && (
              <div className="text-right">
                <p className="text-blue-100 text-sm mb-1">Target</p>
                <p className="text-3xl font-bold">{profile.target_band}</p>
                <p className="text-blue-200 text-sm mt-1">
                  {overallBand >= profile.target_band
                    ? '🎉 Achieved!'
                    : `${(profile.target_band - overallBand).toFixed(1)} bands remaining`}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Band scale radar-style grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {skills.map(({ key, label, icon: Icon, color, bg }) => {
          const band = skillBands[key]
          const history = skillHistory[key] || []
          const trend = history.length >= 2
            ? history[0] - history[1]
            : null

          return (
            <Card key={key}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{label}</h3>
                      {band && <p className="text-xs text-slate-400">{getBandLabel(band)} level</p>}
                    </div>
                  </div>
                  <div className="text-right">
                    {band ? (
                      <>
                        <p className={`text-3xl font-bold ${bandScoreColor(band)}`}>{band.toFixed(1)}</p>
                        {trend !== null && (
                          <Badge variant={trend > 0 ? 'success' : trend < 0 ? 'danger' : 'default'} className="text-xs mt-1">
                            {trend > 0 ? `+${trend.toFixed(1)}` : trend.toFixed(1)}
                          </Badge>
                        )}
                      </>
                    ) : (
                      <p className="text-slate-300 text-2xl font-bold">—</p>
                    )}
                  </div>
                </div>

                {/* Band scale */}
                <div className="space-y-1.5">
                  {bandScale.map(b => {
                    const isTarget = profile?.target_band === b
                    const isCurrent = band && Math.abs(band - b) < 0.3
                    return (
                      <div key={b} className="flex items-center gap-2">
                        <span className={`text-xs w-8 text-right font-medium
                          ${isCurrent ? bandScoreColor(b) : isTarget ? 'text-blue-500' : 'text-slate-300'}`}>
                          {b}
                        </span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          {band && band >= b && (
                            <div className="h-full gradient-bg rounded-full" />
                          )}
                        </div>
                        {isTarget && <span className="text-xs text-blue-400 font-medium">target</span>}
                        {isCurrent && !isTarget && <span className="text-xs text-emerald-500 font-medium">you</span>}
                      </div>
                    )
                  })}
                </div>

                {!band && (
                  <div className="mt-4 text-center">
                    <p className="text-sm text-slate-400">No data yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Map legend */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-bold text-slate-900 mb-4">IELTS Band Descriptors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(bandDescriptors).reverse().map(([band, label]) => (
              <div key={band} className="flex items-center gap-2.5 p-3 bg-slate-50 rounded-xl">
                <span className={`text-xl font-bold ${bandScoreColor(Number(band))}`}>{band}</span>
                <span className="text-sm text-slate-600">{label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
