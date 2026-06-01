import Link from 'next/link'
import { BookOpen, Clock, BarChart2, ChevronRight, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { readingPassages } from '@/lib/data/reading-passages'

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success',
  Medium: 'warning',
  Hard: 'danger',
}

const tips = [
  'Savollarni passajdan oldin o\'qing — nima izlashingizni bilib oling',
  'Skimming (umumiy ma\'no) va scanning (ma\'lum ma\'lumot) texnikalarini mashq qiling',
  'True/False/NG: "False" va "Not Given" ni diqqat bilan farqlang',
  'Vaqtni boshqaring: har bir passajga 20 daqiqadan ko\'p sarflamang',
]

export default function ReadingPage() {
  return (
    <div className="min-h-full py-10" style={{ background: 'var(--muted-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Reading Practice</h1>
              <p className="text-slate-500">IELTS Academic &amp; General Training Reading</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">60 min</p>
              <p className="text-xs text-slate-500 mt-1">Imtihon davomiyligi</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">10</p>
              <p className="text-xs text-slate-500 mt-1">Passajlar soni</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">13</p>
              <p className="text-xs text-slate-500 mt-1">Har passajda savol</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Passages list */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Practice Passages ({readingPassages.length} ta)
            </h2>
            <div className="space-y-4">
              {readingPassages.map(passage => (
                <Card key={passage.id} hover>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Badge variant={difficultyVariant[passage.difficulty]}>{passage.difficulty}</Badge>
                          <Badge variant={passage.category === 'Academic' ? 'info' : 'success'}>
                            {passage.category}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{passage.title}</h3>
                        <p className="text-sm text-slate-500 mb-3 leading-relaxed">{passage.excerpt}</p>
                        <div className="flex flex-wrap gap-2">
                          {passage.topics.map(t => (
                            <span key={t} className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-3 text-sm text-slate-400 mb-4 justify-end">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {passage.time}m
                          </span>
                          <span className="flex items-center gap-1">
                            <BarChart2 className="w-3.5 h-3.5" /> {passage.questions.length}q
                          </span>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/reading/${passage.id}`}>
                            Boshlash <ChevronRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Reading Maslahatlari</h3>
                <ul className="space-y-3">
                  {tips.map(tip => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-600 leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Difficulty breakdown */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Qiyinlik darajasi</h3>
                <div className="space-y-3">
                  {(['Easy', 'Medium', 'Hard'] as const).map(d => {
                    const count = readingPassages.filter(p => p.difficulty === d).length
                    return (
                      <div key={d} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant={difficultyVariant[d]}>{d}</Badge>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${d === 'Easy' ? 'bg-emerald-500' : d === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${(count / readingPassages.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-slate-700 w-6">{count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <div className="gradient-bg rounded-2xl p-6 text-white">
              <BookOpen className="w-8 h-8 mb-3 text-blue-200" />
              <h3 className="font-bold text-lg mb-2">Mock Test</h3>
              <p className="text-blue-100 text-sm mb-4">
                60 daqiqali to'liq reading testi — 3 ta passaj, 40 ta savol.
              </p>
              <Button variant="secondary" className="w-full" asChild>
                <Link href="/mock-exams">Mock Testni boshlash</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
