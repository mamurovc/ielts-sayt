import Link from 'next/link'
import {
  Headphones, BookOpen, PenLine, Mic, Flame,
  Trophy, Target, ArrowRight, CheckCircle, Clock
} from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { bandScoreColor } from '@/lib/utils'

const dailyTasks = [
  { skill: 'Listening', href: '/listening', icon: Headphones, color: 'text-violet-500', bg: 'bg-violet-50', duration: '10 min', done: false },
  { skill: 'Reading', href: '/reading', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', duration: '20 min', done: false },
  { skill: 'Vocabulary', href: '/vocabulary', icon: BookOpen, color: 'text-indigo-500', bg: 'bg-indigo-50', duration: '5 min', done: false },
]

export default async function TodayPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, target_band')
    .eq('id', user!.id)
    .single()

  const { data: results } = await supabase
    .from('practice_results')
    .select('skill, band, completed_at')
    .eq('user_id', user!.id)
    .order('completed_at', { ascending: false })
    .limit(20)

  const skillBands: Record<string, number> = {}
  for (const r of results || []) {
    if (!skillBands[r.skill]) skillBands[r.skill] = r.band
  }

  const skills = ['reading', 'listening', 'writing', 'speaking']
  const overallBand = skills.every(s => skillBands[s])
    ? (skills.reduce((sum, s) => sum + skillBands[s], 0) / 4).toFixed(1)
    : null

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  const firstName = profile?.full_name?.split(' ')[0] || 'there'

  return (
    <div className="min-h-full py-8 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Greeting */}
      <div className="mb-8">
        <p className="text-sm text-slate-400 font-medium mb-1">{today}</p>
        <h1 className="text-3xl font-bold text-slate-900">
          Good day, {firstName}! 👋
        </h1>
        <p className="text-slate-500 mt-1">Here's what's on your plate today.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">

          {/* Daily tasks */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-slate-900">Today's Tasks</h2>
                <Badge variant="info">0 / {dailyTasks.length} done</Badge>
              </div>
              <div className="space-y-3">
                {dailyTasks.map(({ skill, href, icon: Icon, color, bg, duration, done }) => (
                  <Link key={skill} href={href}>
                    <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-150 group
                      ${done ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-100 hover:border-blue-200 hover:bg-blue-50/30'}`}>
                      <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                        <Icon className={`w-5 h-5 ${color}`} />
                      </div>
                      <div className="flex-1">
                        <p className={`font-semibold ${done ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                          {skill} Practice
                        </p>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {duration}
                        </p>
                      </div>
                      {done
                        ? <CheckCircle className="w-5 h-5 text-emerald-500" />
                        : <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                      }
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills snapshot */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-slate-900">Skills Snapshot</h2>
                <Link href="/score-map">
                  <Button variant="ghost" size="sm" className="text-blue-600 text-xs">View Score Map →</Button>
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  { skill: 'Listening', key: 'listening', icon: Headphones, color: 'text-violet-500', bg: 'bg-violet-50', href: '/listening' },
                  { skill: 'Reading', key: 'reading', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', href: '/reading' },
                  { skill: 'Writing', key: 'writing', icon: PenLine, color: 'text-emerald-500', bg: 'bg-emerald-50', href: '/writing' },
                  { skill: 'Speaking', key: 'speaking', icon: Mic, color: 'text-orange-500', bg: 'bg-orange-50', href: '/speaking' },
                ].map(({ skill, key, icon: Icon, color, bg, href }) => {
                  const band = skillBands[key]
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-7 h-7 ${bg} rounded-lg flex items-center justify-center`}>
                            <Icon className={`w-3.5 h-3.5 ${color}`} />
                          </div>
                          <span className="text-sm font-medium text-slate-700">{skill}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {band
                            ? <span className={`text-sm font-bold ${bandScoreColor(band)}`}>Band {band.toFixed(1)}</span>
                            : <Link href={href}><span className="text-xs text-blue-500 hover:underline">Start practice →</span></Link>
                          }
                        </div>
                      </div>
                      <Progress value={band ? (band / 9) * 100 : 0} />
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Streak */}
          <Card>
            <CardContent className="p-5 text-center">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Flame className="w-7 h-7 text-orange-500" />
              </div>
              <p className="text-4xl font-bold text-slate-900">3</p>
              <p className="text-sm text-slate-500 mt-1">Day streak</p>
              <p className="text-xs text-orange-500 mt-1 font-medium">Keep it up!</p>
            </CardContent>
          </Card>

          {/* Target */}
          <Card className="gradient-bg text-white">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-blue-200" />
                <span className="text-sm text-blue-100 font-medium">Target Band</span>
              </div>
              <p className="text-4xl font-bold mb-3">{profile?.target_band ?? '?'}</p>
              {overallBand && profile?.target_band && (
                <>
                  <div className="h-1.5 bg-white/20 rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-white rounded-full"
                      style={{ width: `${Math.min((parseFloat(overallBand) / profile.target_band) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-blue-100">
                    Current: <span className="font-bold text-white">{overallBand}</span>
                    {parseFloat(overallBand) >= profile.target_band
                      ? ' 🎉 Achieved!'
                      : ` · ${(profile.target_band - parseFloat(overallBand)).toFixed(1)} to go`}
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          {/* Leaderboard teaser */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <h3 className="font-bold text-slate-900">Top this week</h3>
              </div>
              {[
                { rank: 1, name: 'Aziz K.', score: 8.5 },
                { rank: 2, name: 'Malika S.', score: 8.0 },
                { rank: 3, name: 'Bobur T.', score: 7.5 },
              ].map(({ rank, name, score }) => (
                <div key={rank} className="flex items-center gap-3 py-2">
                  <span className={`text-sm font-bold w-5 ${rank === 1 ? 'text-yellow-500' : rank === 2 ? 'text-slate-400' : 'text-amber-600'}`}>
                    #{rank}
                  </span>
                  <span className="flex-1 text-sm text-slate-700">{name}</span>
                  <span className="text-sm font-semibold text-blue-600">{score}</span>
                </div>
              ))}
              <Link href="/leaderboard">
                <Button variant="ghost" size="sm" className="w-full mt-2 text-xs text-slate-500">
                  Full leaderboard →
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
