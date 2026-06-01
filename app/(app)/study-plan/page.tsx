import { BookMarked, CalendarDays, ChevronRight, Zap, Target } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const weeks = [
  {
    week: 1,
    theme: 'Foundation',
    focus: 'Understand exam format & build vocabulary base',
    days: [
      { day: 'Mon', tasks: ['Listening Section 1–2', 'Vocabulary: Environment'] },
      { day: 'Tue', tasks: ['Reading Passage 1', 'Writing Task 1 intro'] },
      { day: 'Wed', tasks: ['Speaking Part 1 practice', 'Vocabulary quiz'] },
      { day: 'Thu', tasks: ['Listening Section 3–4', 'Reading Passage 2'] },
      { day: 'Fri', tasks: ['Writing Task 2 essay', 'Mock test review'] },
      { day: 'Sat', tasks: ['Full Reading test', 'Vocabulary revision'] },
      { day: 'Sun', tasks: ['Rest & review weak areas'] },
    ],
    status: 'current',
  },
  {
    week: 2,
    theme: 'Skill Building',
    focus: 'Deep dive into question types and strategies',
    days: [],
    status: 'upcoming',
  },
  {
    week: 3,
    theme: 'Practice',
    focus: 'Timed practice tests and self-assessment',
    days: [],
    status: 'upcoming',
  },
  {
    week: 4,
    theme: 'Exam Simulation',
    focus: 'Full mock tests under real exam conditions',
    days: [],
    status: 'upcoming',
  },
]

const plans = [
  { title: '4-Week Intensive', band: '7.0+', hours: '2–3 hrs/day', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50' },
  { title: '8-Week Standard', band: '6.5+', hours: '1–2 hrs/day', icon: CalendarDays, color: 'text-blue-500', bg: 'bg-blue-50' },
  { title: 'Custom Plan', band: 'Any', hours: 'Flexible', icon: Target, color: 'text-violet-500', bg: 'bg-violet-50' },
]

export default function StudyPlanPage() {
  return (
    <div className="min-h-full py-8 px-4 sm:px-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Study Plan</h1>
        <p className="text-slate-500 mt-1">Your personalised IELTS preparation roadmap</p>
      </div>

      {/* Plan selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {plans.map(({ title, band, hours, icon: Icon, color, bg }) => (
          <Card key={title} hover className="cursor-pointer border-2 border-transparent hover:border-blue-200 transition-all">
            <CardContent className="p-5">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <h3 className="font-bold text-slate-900">{title}</h3>
              <p className="text-sm text-slate-500 mt-1">Target: <span className="font-semibold text-blue-600">{band}</span></p>
              <p className="text-xs text-slate-400 mt-0.5">{hours}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly plan */}
      <h2 className="text-xl font-bold text-slate-900 mb-4">4-Week Intensive Plan</h2>
      <div className="space-y-4">
        {weeks.map(({ week, theme, focus, days, status }) => (
          <Card key={week} className={status === 'current' ? 'border-blue-200 ring-1 ring-blue-100' : ''}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold
                    ${status === 'current' ? 'gradient-bg text-white' : 'bg-slate-100 text-slate-500'}`}>
                    W{week}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900">Week {week}: {theme}</h3>
                      {status === 'current' && <Badge variant="info">Current</Badge>}
                      {status === 'upcoming' && <Badge variant="default">Upcoming</Badge>}
                    </div>
                    <p className="text-sm text-slate-500">{focus}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300" />
              </div>

              {days.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2 mt-4">
                  {days.map(({ day, tasks }) => (
                    <div key={day} className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs font-semibold text-slate-500 mb-2">{day}</p>
                      {tasks.map(t => (
                        <p key={t} className="text-xs text-slate-600 leading-relaxed mb-1">• {t}</p>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Button size="lg" asChild>
          <Link href="/today">Start today's tasks <ChevronRight className="w-4 h-4" /></Link>
        </Button>
      </div>
    </div>
  )
}
