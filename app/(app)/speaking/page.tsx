import Link from 'next/link'
import { Mic, Clock, ChevronRight, CheckCircle, MessageSquare } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const topics = [
  {
    id: 1,
    part: 'Part 1',
    title: 'Daily Life & Hobbies',
    difficulty: 'Easy',
    questions: 8,
    time: 5,
    desc: 'Introduction and interview about familiar topics — your home, family, work, studies, and interests.',
    sample: 'Do you enjoy cooking? What kind of food do you like to make at home?',
  },
  {
    id: 2,
    part: 'Part 2',
    title: 'Describe a Memorable Journey',
    difficulty: 'Medium',
    questions: 1,
    time: 4,
    desc: 'Individual long turn — speak for 1–2 minutes about the given topic using the cue card.',
    sample: 'Describe a journey you remember well. You should say: where you went, why you went there, what happened, and explain why you remember it.',
  },
  {
    id: 3,
    part: 'Part 3',
    title: 'Technology & Society',
    difficulty: 'Hard',
    questions: 6,
    time: 5,
    desc: 'Two-way discussion — more abstract questions related to the Part 2 topic, requiring deeper analysis.',
    sample: 'Do you think technology has changed the way people travel? In what ways might travel change in the future?',
  },
  {
    id: 4,
    part: 'Part 1',
    title: 'Work & Study',
    difficulty: 'Easy',
    questions: 8,
    time: 5,
    desc: 'Questions about your current work or studies, future plans, and daily routines.',
    sample: 'What subject do you enjoy studying the most and why?',
  },
  {
    id: 5,
    part: 'Part 2',
    title: 'Describe an Important Decision',
    difficulty: 'Medium',
    questions: 1,
    time: 4,
    desc: 'Speak for 1–2 minutes about an important decision you have made in your life.',
    sample: 'Describe an important decision you have made. You should say: what the decision was, how you made it, what the result was, and whether it was a good decision.',
  },
  {
    id: 6,
    part: 'Part 3',
    title: 'Environment & Future',
    difficulty: 'Hard',
    questions: 6,
    time: 5,
    desc: 'Discuss broader environmental issues and your opinions on sustainability and the future.',
    sample: 'Who do you think is more responsible for protecting the environment — individuals or governments?',
  },
]

const assessmentCriteria = [
  { name: 'Fluency & Coherence', pct: 25, desc: 'Speaks at length without loss of coherence' },
  { name: 'Lexical Resource', pct: 25, desc: 'Wide vocabulary used flexibly and accurately' },
  { name: 'Grammatical Range & Accuracy', pct: 25, desc: 'Wide range of structures used accurately' },
  { name: 'Pronunciation', pct: 25, desc: 'Pronunciation is easy to understand throughout' },
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success', Medium: 'warning', Hard: 'danger',
}

export default function SpeakingPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <Mic className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Speaking Practice</h1>
              <p className="text-slate-500">IELTS Speaking — 3 parts, 11–14 minutes</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">14 min</p>
              <p className="text-xs text-slate-500 mt-1">Max duration</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">3</p>
              <p className="text-xs text-slate-500 mt-1">Parts</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">1:1</p>
              <p className="text-xs text-slate-500 mt-1">With examiner</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Practice Topics</h2>
            <div className="space-y-4">
              {topics.map(topic => (
                <Card key={topic.id} hover>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="info">{topic.part}</Badge>
                          <Badge variant={difficultyVariant[topic.difficulty]}>{topic.difficulty}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{topic.title}</h3>
                        <p className="text-sm text-slate-500 mb-3">{topic.desc}</p>
                        <div className="bg-orange-50 rounded-xl p-3">
                          <p className="text-xs text-slate-500 mb-1 font-medium flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5" /> Sample question
                          </p>
                          <p className="text-sm text-slate-700 italic">"{topic.sample}"</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {topic.time}m</span>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/speaking/${topic.id}`}>
                            Practice <ChevronRight className="w-4 h-4" />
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
                <h3 className="font-bold text-slate-900 mb-4">Assessment Criteria</h3>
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
                <h3 className="font-bold text-slate-900 mb-4">Speaking Tips</h3>
                <ul className="space-y-3">
                  {[
                    'Extend answers in Part 1 — aim for 2–3 sentences',
                    'Use Part 2 prep time (1 min) to note key ideas',
                    'Show a wide range of vocabulary naturally',
                    'Self-correction is fine — it shows awareness',
                    'Speak at a natural pace — not too fast',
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
