import Link from 'next/link'
import { BookOpen, Headphones, PenLine, Mic, TrendingUp, Calendar, Target, ChevronRight, Flame } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { bandScoreColor } from '@/lib/utils'

const skillConfig = {
  reading: { icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', href: '/reading' },
  listening: { icon: Headphones, color: 'text-violet-500', bg: 'bg-violet-50', href: '/listening' },
  writing: { icon: PenLine, color: 'text-emerald-500', bg: 'bg-emerald-50', href: '/writing' },
  speaking: { icon: Mic, color: 'text-orange-500', bg: 'bg-orange-50', href: '/speaking' },
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user!.id).single()
  const { data: results } = await supabase
    .from('practice_results')
    .select('*')
    .eq('user_id', user!.id)
    .order('completed_at', { ascending: false })
    .limit(20)

  const skillBands: Record<string, number> = {}
  const skillCounts: Record<string, number> = {}

  for (const result of results || []) {
    if (!skillBands[result.skill]) {
      skillBands[result.skill] = result.band
      skillCounts[result.skill] = 1
    } else {
      skillBands[result.skill] = (skillBands[result.skill] + result.band) / 2
      skillCounts[result.skill]++
    }
  }

  const overallBand = Object.values(skillBands).length > 0
    ? (Object.values(skillBands).reduce((a, b) => a + b, 0) / Object.values(skillBands).length).toFixed(1)
    : null

  const recentResults = (results || []).slice(0, 5)
  const totalTests = (results || []).length
  const streak = 3 // TODO: calculate from results dates

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome back, {profile?.full_name?.split(' ')[0] || 'Student'} 👋
          </h1>
          <p className="text-slate-500 mt-1">Here&apos;s your preparation overview</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm text-slate-500 font-medium">Overall Band</span>
              </div>
              <p className={`text-3xl font-bold ${overallBand ? bandScoreColor(parseFloat(overallBand)) : 'text-slate-300'}`}>
                {overallBand ?? '—'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-violet-600" />
                </div>
                <span className="text-sm text-slate-500 font-medium">Target Band</span>
              </div>
              <p className="text-3xl font-bold text-slate-900">{profile?.target_band ?? '—'}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="text-sm text-slate-500 font-medium">Tests Taken</span>
              </div>
              <p className="text-3xl font-bold text-slate-900">{totalTests}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Flame className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-sm text-slate-500 font-medium">Day Streak</span>
              </div>
              <p className="text-3xl font-bold text-slate-900">{streak}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Skills progress */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold text-slate-900">Skills Progress</h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(skillConfig).map(([skill, config]) => {
                    const band = skillBands[skill]
                    const Icon = config.icon
                    return (
                      <div key={skill}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 ${config.bg} rounded-lg flex items-center justify-center`}>
                              <Icon className={`w-4 h-4 ${config.color}`} />
                            </div>
                            <span className="font-medium text-slate-900 capitalize">{skill}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            {band ? (
                              <span className={`text-xl font-bold ${bandScoreColor(band)}`}>{band.toFixed(1)}</span>
                            ) : (
                              <Badge variant="default">Not started</Badge>
                            )}
                            <Link href={config.href}>
                              <Button variant="ghost" size="icon">
                                <ChevronRight className="w-4 h-4" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                        <Progress value={band ? (band / 9) * 100 : 0} />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent activity */}
            {recentResults.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-lg font-bold text-slate-900">Recent Activity</h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentResults.map(result => {
                      const config = skillConfig[result.skill as keyof typeof skillConfig]
                      const Icon = config.icon
                      return (
                        <div key={result.id} className="flex items-center justify-between py-2">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 ${config.bg} rounded-lg flex items-center justify-center`}>
                              <Icon className={`w-4 h-4 ${config.color}`} />
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 capitalize">{result.skill} Practice</p>
                              <p className="text-xs text-slate-400">
                                {new Date(result.completed_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </p>
                            </div>
                          </div>
                          <span className={`text-lg font-bold ${bandScoreColor(result.band)}`}>
                            Band {result.band}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Quick practice */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold text-slate-900">Quick Practice</h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(skillConfig).map(([skill, config]) => {
                    const Icon = config.icon
                    return (
                      <Link key={skill} href={config.href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                        <div className={`w-9 h-9 ${config.bg} rounded-lg flex items-center justify-center`}>
                          <Icon className={`w-4 h-4 ${config.color}`} />
                        </div>
                        <span className="font-medium text-slate-700 capitalize group-hover:text-slate-900">{skill}</span>
                        <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-blue-500" />
                      </Link>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Target info */}
            <Card className="gradient-bg text-white">
              <CardContent className="p-6">
                <Target className="w-8 h-8 mb-3 text-blue-200" />
                <p className="text-blue-100 text-sm mb-1">Your target</p>
                <p className="text-4xl font-bold mb-4">Band {profile?.target_band ?? '?'}</p>
                {overallBand && profile?.target_band && (
                  <>
                    <p className="text-blue-100 text-sm mb-2">
                      {parseFloat(overallBand) >= profile.target_band
                        ? '🎉 Target achieved!'
                        : `${(profile.target_band - parseFloat(overallBand)).toFixed(1)} bands to go`}
                    </p>
                    <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white rounded-full transition-all"
                        style={{ width: `${Math.min((parseFloat(overallBand) / profile.target_band) * 100, 100)}%` }}
                      />
                    </div>
                  </>
                )}
                <Button variant="secondary" size="sm" className="mt-4 w-full" asChild>
                  <Link href="/practice">Take a mock test</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
