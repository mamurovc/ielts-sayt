import Link from 'next/link'
import { Mic, Clock, ChevronRight, CheckCircle, MessageSquare } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { speakingTopics } from '@/lib/data/speaking-questions'

const assessmentCriteria = [
  { name: 'Fluency & Coherence',          pct: 25, desc: 'Speaks at length without loss of coherence' },
  { name: 'Lexical Resource',             pct: 25, desc: 'Wide vocabulary used flexibly and accurately' },
  { name: 'Grammatical Range & Accuracy', pct: 25, desc: 'Wide range of structures used accurately' },
  { name: 'Pronunciation',               pct: 25, desc: 'Pronunciation is easy to understand throughout' },
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success', Medium: 'warning', Hard: 'danger',
}

const partColor: Record<number, string> = {
  1: 'bg-blue-50 text-blue-600',
  2: 'bg-orange-50 text-orange-600',
  3: 'bg-violet-50 text-violet-600',
}

const totalQuestions = speakingTopics.reduce((sum, t) => sum + t.questions.length, 0)

export default function SpeakingPage() {
  return (
    <div className="min-h-full py-10" style={{ background: 'var(--muted-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <Mic className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Speaking Practice</h1>
              <p className="text-slate-500">IELTS Speaking — 3 qism, 11–14 daqiqa</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">14 min</p>
              <p className="text-xs text-slate-500 mt-1">Maksimal vaqt</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">3</p>
              <p className="text-xs text-slate-500 mt-1">Qismlar soni</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">{speakingTopics.length}</p>
              <p className="text-xs text-slate-500 mt-1">Mavzular</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">{totalQuestions}</p>
              <p className="text-xs text-slate-500 mt-1">Jami savollar</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {([1, 2, 3] as const).map(part => {
              const partTopics = speakingTopics.filter(t => t.part === part)
              const partDesc: Record<number, string> = {
                1: 'Tanish mavzular haqida qisqa savol-javob (4-5 daqiqa)',
                2: 'Cue card bo\'yicha 1-2 daqiqa gapirish (1 daqiqa tayyorlik)',
                3: 'Abstrakt mavzularda chuqur muhokama (4-5 daqiqa)',
              }
              return (
                <div key={part}>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-xl font-bold text-slate-900">Part {part}</h2>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${partColor[part]}`}>
                      {partDesc[part]}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {partTopics.map(topic => {
                      const firstQ = topic.questions[0]
                      const sampleText = firstQ
                        ? (firstQ.question.length > 120
                          ? firstQ.question.slice(0, 120) + '…'
                          : firstQ.question)
                        : ''
                      return (
                        <Card key={topic.id} hover>
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                  <Badge variant="info">Part {topic.part}</Badge>
                                  <Badge variant={difficultyVariant[topic.difficulty]}>
                                    {topic.difficulty}
                                  </Badge>
                                  <span className="text-xs text-slate-400">
                                    {topic.questions.length} savol
                                  </span>
                                </div>
                                <h3 className="text-base font-semibold text-slate-900 mb-1">{topic.title}</h3>
                                {sampleText && (
                                  <div className="bg-orange-50 rounded-xl p-3 mt-2">
                                    <p className="text-xs text-slate-500 mb-1 font-medium flex items-center gap-1">
                                      <MessageSquare className="w-3.5 h-3.5" /> Namuna savol
                                    </p>
                                    <p className="text-sm text-slate-700 italic leading-relaxed">
                                      &ldquo;{sampleText}&rdquo;
                                    </p>
                                  </div>
                                )}
                              </div>
                              <div className="text-right flex-shrink-0">
                                <div className="flex items-center gap-2 text-sm text-slate-400 mb-4 justify-end">
                                  <Clock className="w-3.5 h-3.5" /> {topic.time}m
                                </div>
                                <Button size="sm" asChild>
                                  <Link href={`/speaking/${topic.id}`}>
                                    Boshlash <ChevronRight className="w-4 h-4" />
                                  </Link>
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Baholash mezonlari</h3>
                <div className="space-y-4">
                  {assessmentCriteria.map(({ name, pct, desc }) => (
                    <div key={name}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-slate-900">{name}</span>
                        <span className="text-sm text-orange-600 font-semibold">{pct}%</span>
                      </div>
                      <p className="text-xs text-slate-500 mb-2">{desc}</p>
                      <div className="h-1.5 bg-orange-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-400 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-3">Part bo'yicha strategiya</h3>
                <div className="space-y-3">
                  {[
                    { part: 1, tip: 'Qisqa emas, kengaytiring — 2-3 gap gapiring' },
                    { part: 2, tip: '1 daqiqa tayyorlikda asosiy fikrlarni yozing' },
                    { part: 3, tip: 'Fikrni asoslang: "I believe... because..."' },
                  ].map(({ part, tip }) => (
                    <div key={part} className="flex items-start gap-3">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${partColor[part]}`}>
                        P{part}
                      </span>
                      <span className="text-sm text-slate-600">{tip}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Speaking Maslahatlari</h3>
                <ul className="space-y-3">
                  {[
                    'Keng lug\'at ishlatib, takrorlashdan saqlaning',
                    'O\'zingizni tuzatish yaxshi — bu onginlikni ko\'rsatadi',
                    'Tabiiy tezlikda gapiring — juda tez emas',
                    'Savol so\'zsiz o\'tib ketsa, takrorlashni so\'rang',
                    'Har doim javobni kengaytiring, misol keltiring',
                  ].map(tip => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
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
