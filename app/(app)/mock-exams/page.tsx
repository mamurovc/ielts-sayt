import Link from 'next/link'
import { ClipboardList, Clock, BarChart2, ChevronRight, CheckCircle, Award } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const mockTests = [
  {
    id: 1,
    title: 'Academic Mock Test 1',
    type: 'Academic',
    difficulty: 'Medium',
    duration: 165,
    sections: ['Reading', 'Listening', 'Writing'],
    questions: 80,
    attempts: 12543,
    rating: 4.8,
  },
  {
    id: 2,
    title: 'Academic Mock Test 2',
    type: 'Academic',
    difficulty: 'Hard',
    duration: 165,
    sections: ['Reading', 'Listening', 'Writing'],
    questions: 80,
    attempts: 8921,
    rating: 4.9,
  },
  {
    id: 3,
    title: 'General Training Test 1',
    type: 'General',
    difficulty: 'Easy',
    duration: 165,
    sections: ['Reading', 'Listening', 'Writing'],
    questions: 80,
    attempts: 6210,
    rating: 4.7,
  },
  {
    id: 4,
    title: 'Listening Only — Full Test',
    type: 'Skill',
    difficulty: 'Medium',
    duration: 40,
    sections: ['Listening'],
    questions: 40,
    attempts: 15670,
    rating: 4.8,
  },
  {
    id: 5,
    title: 'Reading Only — Academic',
    type: 'Skill',
    difficulty: 'Hard',
    duration: 60,
    sections: ['Reading'],
    questions: 40,
    attempts: 11203,
    rating: 4.9,
  },
  {
    id: 6,
    title: 'Writing Tasks 1 & 2',
    type: 'Skill',
    difficulty: 'Hard',
    duration: 60,
    sections: ['Writing'],
    questions: 2,
    attempts: 7845,
    rating: 4.7,
  },
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success', Medium: 'warning', Hard: 'danger',
}

const typeVariant: Record<string, 'info' | 'default' | 'success'> = {
  Academic: 'info', General: 'success', Skill: 'default',
}

export default function PracticePage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
              <ClipboardList className="w-6 h-6 text-slate-700" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Practice Tests</h1>
              <p className="text-slate-500">Full mock tests and skill-specific practice sessions</p>
            </div>
          </div>

          {/* What to expect */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 mt-6">
            <h3 className="font-bold text-slate-900 mb-4">What to expect in the IELTS exam</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Listening', time: '40 min', q: '40 questions', color: 'text-violet-600' },
                { label: 'Reading', time: '60 min', q: '40 questions', color: 'text-blue-600' },
                { label: 'Writing', time: '60 min', q: '2 tasks', color: 'text-emerald-600' },
                { label: 'Speaking', time: '11–14 min', q: '3 parts', color: 'text-orange-600' },
              ].map(({ label, time, q, color }) => (
                <div key={label} className="border border-slate-100 rounded-xl p-4">
                  <p className={`font-bold text-lg ${color}`}>{label}</p>
                  <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {time}
                  </p>
                  <p className="text-sm text-slate-500 flex items-center gap-1">
                    <BarChart2 className="w-3.5 h-3.5" /> {q}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Available Tests</h2>
            <div className="space-y-4">
              {mockTests.map(test => (
                <Card key={test.id} hover>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={typeVariant[test.type]}>{test.type}</Badge>
                          <Badge variant={difficultyVariant[test.difficulty]}>{test.difficulty}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{test.title}</h3>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {test.sections.map(s => (
                            <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">{s}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {test.duration} min</span>
                          <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {test.questions} questions</span>
                          <span className="flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-yellow-500" /> {test.rating}
                          </span>
                          <span>{test.attempts.toLocaleString()} attempts</span>
                        </div>
                      </div>
                      <Button size="md" asChild>
                        <Link href={`/practice/${test.id}`}>
                          Start <ChevronRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Test-taking Tips</h3>
                <ul className="space-y-3">
                  {[
                    'Use real exam conditions — no interruptions',
                    'Set a timer and stick to it strictly',
                    'Review your answers if time allows',
                    'Read all instructions carefully before starting',
                    'Transfer answers accurately in Reading/Listening',
                  ].map(tip => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="gradient-bg text-white">
              <CardContent className="p-6">
                <Award className="w-8 h-8 mb-3 text-blue-200" />
                <h3 className="font-bold text-lg mb-2">Full Exam Simulation</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Experience all 4 skills in one complete session: Listening → Reading → Writing. Speaking is assessed separately.
                </p>
                <Button variant="secondary" className="w-full" asChild>
                  <Link href="/practice/full">Take Full Exam</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
