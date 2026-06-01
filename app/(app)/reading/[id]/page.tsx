'use client'

import { useState, useEffect, useCallback, use } from 'react'
import { useRouter } from 'next/navigation'
import { readingPassages } from '@/lib/data/reading-passages'
import {
  Clock, ChevronLeft, CheckCircle2, XCircle, Trophy,
  BookOpen, AlertCircle, RotateCcw
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const TOTAL_SECONDS = 20 * 60

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

function bandFromScore(correct: number, total: number): string {
  const pct = correct / total
  if (pct >= 0.92) return '8.5 – 9.0'
  if (pct >= 0.85) return '8.0'
  if (pct >= 0.77) return '7.5'
  if (pct >= 0.69) return '7.0'
  if (pct >= 0.62) return '6.5'
  if (pct >= 0.54) return '6.0'
  if (pct >= 0.46) return '5.5'
  return '5.0 or below'
}

export default function ReadingPassagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()

  const passage = readingPassages.find(p => p.id === Number(id))

  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS)
  const [submitted, setSubmitted] = useState(false)
  const [started, setStarted] = useState(false)

  const handleSubmit = useCallback(() => {
    setSubmitted(true)
    setStarted(false)
  }, [])

  // Timer
  useEffect(() => {
    if (!started || submitted) return
    if (timeLeft <= 0) { handleSubmit(); return }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [started, submitted, timeLeft, handleSubmit])

  if (!passage) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full py-20 gap-4">
        <AlertCircle className="w-12 h-12 text-slate-300" />
        <p className="text-slate-500 text-lg">Passage topilmadi</p>
        <Button onClick={() => router.push('/reading')} variant="outline">
          <ChevronLeft className="w-4 h-4" /> Orqaga
        </Button>
      </div>
    )
  }

  // ── Results screen ──────────────────────────────────────────────────
  if (submitted) {
    const correct = passage.questions.filter(q => answers[q.id] === q.answer).length
    const total = passage.questions.length
    const pct = Math.round((correct / total) * 100)
    const band = bandFromScore(correct, total)

    return (
      <div className="min-h-full py-10 px-4 sm:px-8 max-w-4xl mx-auto">
        <Button variant="ghost" size="sm" onClick={() => router.push('/reading')} className="mb-6">
          <ChevronLeft className="w-4 h-4" /> Barcha passajlar
        </Button>

        {/* Score summary */}
        <div className="gradient-bg rounded-3xl p-8 text-white mb-8 text-center">
          <Trophy className="w-12 h-12 mx-auto mb-3 text-yellow-300" />
          <h1 className="text-3xl font-bold mb-1">{correct} / {total}</h1>
          <p className="text-blue-100 text-lg mb-4">Estimated Band Score: <strong className="text-white">{band}</strong></p>
          <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
            <div className="bg-white/15 rounded-xl p-3">
              <p className="text-2xl font-bold">{pct}%</p>
              <p className="text-xs text-blue-200">Accuracy</p>
            </div>
            <div className="bg-white/15 rounded-xl p-3">
              <p className="text-2xl font-bold text-emerald-300">{correct}</p>
              <p className="text-xs text-blue-200">To'g'ri</p>
            </div>
            <div className="bg-white/15 rounded-xl p-3">
              <p className="text-2xl font-bold text-red-300">{total - correct}</p>
              <p className="text-xs text-blue-200">Noto'g'ri</p>
            </div>
          </div>
        </div>

        {/* Answer review */}
        <h2 className="text-xl font-bold text-slate-900 mb-4">Javoblarni ko'rib chiqish</h2>
        <div className="space-y-4 mb-8">
          {passage.questions.map(q => {
            const userAnswer = answers[q.id]
            const isCorrect = userAnswer === q.answer
            return (
              <div
                key={q.id}
                className={cn(
                  'rounded-2xl border p-5',
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-red-50 border-red-200'
                )}
              >
                <div className="flex items-start gap-3">
                  {isCorrect
                    ? <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    : <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  }
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-slate-400">Q{q.id}</span>
                      <Badge variant={q.type === 'tfng' ? 'info' : 'default'} className="text-xs">
                        {q.type === 'tfng' ? 'T/F/NG' : 'MCQ'}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-slate-800 mb-3">{q.text}</p>
                    <div className="flex flex-wrap gap-2">
                      {q.options.map(opt => (
                        <span
                          key={opt}
                          className={cn(
                            'px-3 py-1 rounded-full text-xs font-medium border',
                            opt === q.answer
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : opt === userAnswer && !isCorrect
                                ? 'bg-red-500 text-white border-red-500'
                                : 'bg-white text-slate-600 border-slate-200'
                          )}
                        >
                          {opt === q.answer && '✓ '}
                          {opt === userAnswer && !isCorrect && '✗ '}
                          {opt}
                        </span>
                      ))}
                    </div>
                    {!isCorrect && userAnswer && (
                      <p className="text-xs text-red-600 mt-2">
                        Siz: <strong>{userAnswer}</strong> · To'g'ri: <strong>{q.answer}</strong>
                      </p>
                    )}
                    {!userAnswer && (
                      <p className="text-xs text-slate-400 mt-2">Javob berilmagan</p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={() => { setAnswers({}); setTimeLeft(TOTAL_SECONDS); setSubmitted(false); setStarted(false) }}>
            <RotateCcw className="w-4 h-4" /> Qayta urinish
          </Button>
          <Button onClick={() => router.push('/reading')}>
            <BookOpen className="w-4 h-4" /> Boshqa passaj
          </Button>
        </div>
      </div>
    )
  }

  // ── Start screen ────────────────────────────────────────────────────
  if (!started) {
    return (
      <div className="min-h-full flex items-center justify-center py-10 px-4">
        <div className="max-w-lg w-full text-center space-y-6">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <Badge variant={passage.difficulty === 'Easy' ? 'success' : passage.difficulty === 'Medium' ? 'warning' : 'danger'} className="mb-3">
              {passage.difficulty}
            </Badge>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">{passage.title}</h1>
            <p className="text-slate-500">{passage.excerpt}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Vaqt', value: `${passage.time} daq` },
              { label: 'Savollar', value: `${passage.questions.length} ta` },
              { label: 'Tur', value: passage.category },
            ].map(({ label, value }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-4">
                <p className="text-lg font-bold text-slate-900">{value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-4 text-left space-y-2">
            {['Passajni diqqat bilan o\'qing, keyin savollarga javob bering',
              'True/False/NG savollarida faqat passajdagi ma\'lumotga tayaning',
              'Har bir savol uchun eng to\'g\'ri javobni tanlang'].map(tip => (
              <p key={tip} className="text-sm text-blue-700 flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">•</span> {tip}
              </p>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.push('/reading')} className="flex-1">
              <ChevronLeft className="w-4 h-4" /> Orqaga
            </Button>
            <Button onClick={() => setStarted(true)} className="flex-1">
              Boshlash <Clock className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // ── Active test screen ──────────────────────────────────────────────
  const answeredCount = Object.keys(answers).length
  const isLow = timeLeft <= 120
  const isMed = timeLeft <= 300 && !isLow

  return (
    <div className="flex flex-col h-full min-h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b bg-white sticky top-0 z-10 flex-shrink-0"
        style={{ borderColor: 'var(--card-border)', background: 'var(--card)' }}>
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={() => router.push('/reading')} className="text-slate-400 hover:text-slate-600 flex-shrink-0">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-sm truncate" style={{ color: 'var(--fg)' }}>{passage.title}</h1>
        </div>
        <div className="flex items-center gap-4 flex-shrink-0">
          <span className="text-xs hidden sm:block" style={{ color: 'var(--muted)' }}>
            {answeredCount}/{passage.questions.length} javob berildi
          </span>
          <div className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono font-bold text-sm',
            isLow ? 'bg-red-100 text-red-600' : isMed ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-50 text-blue-600'
          )}>
            <Clock className="w-3.5 h-3.5" />
            {formatTime(timeLeft)}
          </div>
          <Button size="sm" onClick={handleSubmit}>
            Tugatish
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 min-h-0 overflow-hidden flex-col lg:flex-row">
        {/* Passage */}
        <div className="lg:w-1/2 overflow-y-auto p-5 sm:p-8 border-b lg:border-b-0 lg:border-r"
          style={{ borderColor: 'var(--card-border)' }}>
          <div className="flex items-center gap-2 mb-4">
            <Badge variant={passage.category === 'Academic' ? 'info' : 'success'}>{passage.category}</Badge>
            <Badge variant={passage.difficulty === 'Easy' ? 'success' : passage.difficulty === 'Medium' ? 'warning' : 'danger'}>
              {passage.difficulty}
            </Badge>
          </div>
          <h2 className="text-xl font-bold mb-5" style={{ color: 'var(--fg)' }}>{passage.title}</h2>
          <div className="prose prose-sm max-w-none leading-relaxed space-y-4">
            {passage.text.split('\n\n').map((para, i) => (
              <p key={i} className="text-sm leading-7" style={{ color: 'var(--fg)', opacity: 0.9 }}>
                {para.trim()}
              </p>
            ))}
          </div>
        </div>

        {/* Questions */}
        <div className="lg:w-1/2 overflow-y-auto p-5 sm:p-8" style={{ background: 'var(--muted-bg)' }}>
          <h2 className="text-base font-bold mb-5" style={{ color: 'var(--fg)' }}>
            Savollar ({passage.questions.length} ta)
          </h2>
          <div className="space-y-6">
            {passage.questions.map(q => {
              const selected = answers[q.id]
              return (
                <div key={q.id} className="rounded-2xl p-5 shadow-sm" style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}>
                  <div className="flex items-start gap-2 mb-3">
                    <span className="flex-shrink-0 w-6 h-6 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {q.id}
                    </span>
                    <div className="flex-1">
                      <Badge variant={q.type === 'tfng' ? 'info' : 'default'} className="text-xs mb-1.5">
                        {q.type === 'tfng' ? 'True / False / Not Given' : 'Multiple Choice'}
                      </Badge>
                      <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--fg)' }}>{q.text}</p>
                    </div>
                  </div>
                  <div className="space-y-2 ml-8">
                    {q.options.map(opt => (
                      <button
                        key={opt}
                        onClick={() => setAnswers(prev => ({ ...prev, [q.id]: opt }))}
                        className={cn(
                          'w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all border',
                          selected === opt
                            ? 'gradient-bg text-white border-transparent font-medium'
                            : 'hover:border-blue-300 hover:bg-blue-50'
                        )}
                        style={selected !== opt ? { background: 'var(--muted-bg)', borderColor: 'var(--card-border)', color: 'var(--fg)' } : {}}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Submit footer */}
          <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--card-border)' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm" style={{ color: 'var(--muted)' }}>
                {answeredCount}/{passage.questions.length} javob berildi
              </span>
              {answeredCount < passage.questions.length && (
                <span className="text-xs text-orange-500">
                  {passage.questions.length - answeredCount} ta savolga javob berilmagan
                </span>
              )}
            </div>
            {/* Progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-1.5 mb-4">
              <div
                className="gradient-bg h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${(answeredCount / passage.questions.length) * 100}%` }}
              />
            </div>
            <Button onClick={handleSubmit} className="w-full" size="lg">
              Natijani ko'rish ({answeredCount}/{passage.questions.length})
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
