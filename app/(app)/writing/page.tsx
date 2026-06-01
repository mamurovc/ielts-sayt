import Link from 'next/link'
import { PenLine, Clock, ChevronRight, CheckCircle, BarChart2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const tasks = [
  {
    id: 1,
    task: 'Task 1',
    type: 'Bar Chart',
    difficulty: 'Medium',
    title: 'International Student Enrollment',
    desc: 'The chart shows the number of international students enrolled in universities across five countries between 2010 and 2020.',
    time: 20,
    words: 150,
    criteria: ['Task Achievement', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range'],
  },
  {
    id: 2,
    task: 'Task 2',
    type: 'Opinion Essay',
    difficulty: 'Hard',
    title: 'Technology and Human Connection',
    desc: 'Some people believe that modern technology has made it easier to maintain relationships. Others argue it has made people more isolated. Discuss both views and give your opinion.',
    time: 40,
    words: 250,
    criteria: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range'],
  },
  {
    id: 3,
    task: 'Task 1',
    type: 'Line Graph',
    difficulty: 'Easy',
    title: 'Global Internet Usage 1995–2020',
    desc: 'The graph below shows the percentage of people using the internet in three different regions over a 25-year period.',
    time: 20,
    words: 150,
    criteria: ['Task Achievement', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range'],
  },
  {
    id: 4,
    task: 'Task 2',
    type: 'Discussion Essay',
    difficulty: 'Hard',
    title: 'Environmental Responsibility',
    desc: 'Many people think that environmental problems are too big for individuals to solve. To what extent do you agree or disagree?',
    time: 40,
    words: 250,
    criteria: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range'],
  },
]

const bandDescriptors = [
  { band: 9, desc: 'Expert user — fully operational command of language' },
  { band: 8, desc: 'Very good — occasional inaccuracies or misunderstandings' },
  { band: 7, desc: 'Good — handles complex language well' },
  { band: 6, desc: 'Competent — generally effective despite inaccuracies' },
  { band: 5, desc: 'Modest — partial command, handles basic communication' },
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success', Medium: 'warning', Hard: 'danger',
}

export default function WritingPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <PenLine className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Writing Practice</h1>
              <p className="text-slate-500">IELTS Writing — Task 1 & Task 2</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">60 min</p>
              <p className="text-xs text-slate-500 mt-1">Exam duration</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">2</p>
              <p className="text-xs text-slate-500 mt-1">Tasks</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">400+</p>
              <p className="text-xs text-slate-500 mt-1">Words minimum</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Writing Tasks</h2>
            <div className="space-y-4">
              {tasks.map(task => (
                <Card key={task.id} hover>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="info">{task.task}</Badge>
                          <Badge variant="default">{task.type}</Badge>
                          <Badge variant={difficultyVariant[task.difficulty]}>{task.difficulty}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{task.title}</h3>
                        <p className="text-sm text-slate-500 mb-3 leading-relaxed line-clamp-2">{task.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {task.criteria.map(c => (
                            <span key={c} className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{c}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {task.time}m</span>
                          <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {task.words}w</span>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/writing/${task.id}`}>
                            Start <ChevronRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Band Descriptors</h3>
                <div className="space-y-3">
                  {bandDescriptors.map(({ band, desc }) => (
                    <div key={band} className="flex items-start gap-3">
                      <div className="w-10 h-7 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-bold">{band}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Writing Tips</h3>
                <ul className="space-y-3">
                  {[
                    'Spend 20 min on Task 1, 40 min on Task 2',
                    'Task 2 is worth twice as many marks',
                    'Always plan before writing (2–3 min)',
                    'Check word count: 150 for T1, 250 for T2',
                    'Leave 3–5 min to proofread',
                  ].map(tip => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
