import Link from 'next/link'
import { Headphones, Clock, BarChart2, ChevronRight, CheckCircle, Volume2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const tests = [
  {
    id: 1,
    title: 'Booking a Campsite',
    section: 'Section 1',
    difficulty: 'Easy',
    questions: 10,
    time: 10,
    type: 'Conversation',
    topics: ['Form Completion', 'Multiple Choice'],
    desc: 'A conversation between two people about booking a camping site.',
  },
  {
    id: 2,
    title: 'Museum Audio Tour',
    section: 'Section 2',
    difficulty: 'Medium',
    questions: 10,
    time: 10,
    type: 'Monologue',
    topics: ['Map Labelling', 'Multiple Choice'],
    desc: 'A guide describing exhibits and facilities in a local museum.',
  },
  {
    id: 3,
    title: 'University Group Discussion',
    section: 'Section 3',
    difficulty: 'Medium',
    questions: 10,
    time: 10,
    type: 'Discussion',
    topics: ['Sentence Completion', 'Multiple Choice'],
    desc: 'Students discussing a research assignment with their tutor.',
  },
  {
    id: 4,
    title: 'Climate Science Lecture',
    section: 'Section 4',
    difficulty: 'Hard',
    questions: 10,
    time: 10,
    type: 'Lecture',
    topics: ['Note Completion', 'Short Answer'],
    desc: 'An academic lecture on the effects of deforestation on global climate.',
  },
]

const tips = [
  'Read the questions before the audio starts',
  'Write answers as you listen — do not wait',
  'Check spelling carefully — wrong spelling = wrong answer',
  'Words are spoken in order of the questions',
  'You hear each recording only once in the real exam',
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success', Medium: 'warning', Hard: 'danger',
}

export default function ListeningPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center">
              <Headphones className="w-6 h-6 text-violet-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Listening Practice</h1>
              <p className="text-slate-500">IELTS Listening — 4 sections, 40 questions</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-violet-600">40 min</p>
              <p className="text-xs text-slate-500 mt-1">Exam duration</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-violet-600">4</p>
              <p className="text-xs text-slate-500 mt-1">Sections</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-violet-600">40</p>
              <p className="text-xs text-slate-500 mt-1">Questions</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Practice by Section</h2>
            <div className="space-y-4">
              {tests.map(test => (
                <Card key={test.id} hover>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="info">{test.section}</Badge>
                          <Badge variant={difficultyVariant[test.difficulty]}>{test.difficulty}</Badge>
                          <Badge variant="default">{test.type}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{test.title}</h3>
                        <p className="text-sm text-slate-500 mb-3">{test.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {test.topics.map(t => (
                            <span key={t} className="text-xs bg-violet-50 text-violet-600 px-2.5 py-1 rounded-full">{t}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {test.time}m</span>
                          <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {test.questions}q</span>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/listening/${test.id}`}>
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
                <h3 className="font-bold text-slate-900 mb-4">Listening Tips</h3>
                <ul className="space-y-3">
                  {tips.map(tip => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-violet-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-600 leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="bg-violet-600 rounded-2xl p-6 text-white">
              <Volume2 className="w-8 h-8 mb-3 text-violet-200" />
              <h3 className="font-bold text-lg mb-2">Full Listening Test</h3>
              <p className="text-violet-100 text-sm mb-4">Complete all 4 sections in one 40-minute session, just like the real exam.</p>
              <Button variant="secondary" className="w-full" asChild>
                <Link href="/practice">Start Mock Test</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
