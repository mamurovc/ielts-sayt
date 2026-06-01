import Link from 'next/link'
import { PenLine, Clock, ChevronRight, CheckCircle, BarChart2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { writingTasks } from '@/lib/data/writing-tasks'

const bandDescriptors = [
  { band: 9, desc: 'Expert user — fully operational command of language' },
  { band: 8, desc: 'Very good — occasional inaccuracies or misunderstandings' },
  { band: 7, desc: 'Good — handles complex language well with few errors' },
  { band: 6, desc: 'Competent — generally effective despite inaccuracies' },
  { band: 5, desc: 'Modest — partial command, handles basic communication' },
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success', Medium: 'warning', Hard: 'danger',
}

const task1Count = writingTasks.filter(t => t.task === 'Task 1').length
const task2Count = writingTasks.filter(t => t.task === 'Task 2').length

export default function WritingPage() {
  return (
    <div className="min-h-full py-10" style={{ background: 'var(--muted-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <PenLine className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Writing Practice</h1>
              <p className="text-slate-500">IELTS Writing — Task 1 &amp; Task 2</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">60 min</p>
              <p className="text-xs text-slate-500 mt-1">Imtihon davomiyligi</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">{task1Count}</p>
              <p className="text-xs text-slate-500 mt-1">Task 1 (Charts)</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">{task2Count}</p>
              <p className="text-xs text-slate-500 mt-1">Task 2 (Essays)</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">400+</p>
              <p className="text-xs text-slate-500 mt-1">So'z minimum</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Task 1 */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-xl font-bold text-slate-900">Task 1</h2>
                <Badge variant="info">Charts &amp; Diagrams</Badge>
                <span className="text-sm text-slate-400">20 daqiqa · 150 so'z</span>
              </div>
              <div className="space-y-4">
                {writingTasks.filter(t => t.task === 'Task 1').map(task => (
                  <Card key={task.id} hover>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge variant="info">{task.task}</Badge>
                            <Badge variant="default">{task.type}</Badge>
                            <Badge variant={difficultyVariant[task.difficulty]}>{task.difficulty}</Badge>
                          </div>
                          <h3 className="text-base font-semibold text-slate-900 mb-1">{task.title}</h3>
                          <p className="text-sm text-slate-500 mb-3 leading-relaxed line-clamp-2">
                            {task.prompt.split('\n')[0]}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {task.criteria.map(c => (
                              <span key={c} className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="flex items-center gap-3 text-sm text-slate-400 mb-4 justify-end">
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {task.time}m</span>
                            <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {task.minWords}w</span>
                          </div>
                          <Button size="sm" asChild>
                            <Link href={`/writing/${task.id}`}>
                              Yozish <ChevronRight className="w-4 h-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Task 2 */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-xl font-bold text-slate-900">Task 2</h2>
                <Badge variant="success">Essays</Badge>
                <span className="text-sm text-slate-400">40 daqiqa · 250 so'z</span>
              </div>
              <div className="space-y-4">
                {writingTasks.filter(t => t.task === 'Task 2').map(task => (
                  <Card key={task.id} hover>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge variant="success">{task.task}</Badge>
                            <Badge variant="default">{task.type}</Badge>
                            <Badge variant={difficultyVariant[task.difficulty]}>{task.difficulty}</Badge>
                          </div>
                          <h3 className="text-base font-semibold text-slate-900 mb-1">{task.title}</h3>
                          <p className="text-sm text-slate-500 mb-3 leading-relaxed line-clamp-2">
                            {task.prompt.split('\n')[0]}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {task.criteria.map(c => (
                              <span key={c} className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="flex items-center gap-3 text-sm text-slate-400 mb-4 justify-end">
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {task.time}m</span>
                            <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {task.minWords}w</span>
                          </div>
                          <Button size="sm" asChild>
                            <Link href={`/writing/${task.id}`}>
                              Yozish <ChevronRight className="w-4 h-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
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
                <h3 className="font-bold text-slate-900 mb-4">Writing Maslahatlari</h3>
                <ul className="space-y-3">
                  {[
                    'Task 1 ga 20 min, Task 2 ga 40 min ajrating',
                    'Task 2 ikkita bahodan qimmatroq',
                    'Yozishdan oldin 2-3 daqiqa rejalashtiring',
                    'T1: 150 so\'z, T2: 250 so\'z minimum',
                    'Tekshirishga 3-5 daqiqa qoldiring',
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
