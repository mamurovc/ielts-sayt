import Link from 'next/link'
import { BookOpen, Clock, BarChart2, ChevronRight, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const passages = [
  {
    id: 1,
    title: 'The Science of Sleep',
    category: 'Academic',
    difficulty: 'Medium',
    questions: 13,
    time: 20,
    topics: ['True/False/NG', 'Summary Completion', 'Multiple Choice'],
    excerpt: 'An exploration of sleep cycles, REM sleep, and their impact on cognitive performance and health.',
  },
  {
    id: 2,
    title: 'Urban Agriculture',
    category: 'Academic',
    difficulty: 'Hard',
    questions: 14,
    time: 20,
    topics: ['Matching Headings', 'Short Answer', 'Sentence Completion'],
    excerpt: 'How cities around the world are integrating food production into urban planning and architecture.',
  },
  {
    id: 3,
    title: 'History of the Internet',
    category: 'General',
    difficulty: 'Easy',
    questions: 12,
    time: 15,
    topics: ['Multiple Choice', 'Matching Information', 'Flow Chart'],
    excerpt: 'A chronological account of the development of the World Wide Web from ARPANET to social media.',
  },
  {
    id: 4,
    title: 'Climate Change and Migration',
    category: 'Academic',
    difficulty: 'Hard',
    questions: 14,
    time: 20,
    topics: ['True/False/NG', 'Matching Features', 'Note Completion'],
    excerpt: 'Examining the relationship between environmental changes and human displacement across the globe.',
  },
  {
    id: 5,
    title: 'Renewable Energy Sources',
    category: 'Academic',
    difficulty: 'Medium',
    questions: 13,
    time: 20,
    topics: ['Diagram Label', 'Summary Completion', 'Multiple Choice'],
    excerpt: 'Comparing solar, wind, and hydroelectric power in terms of efficiency and environmental impact.',
  },
  {
    id: 6,
    title: 'The Art of Memory',
    category: 'General',
    difficulty: 'Easy',
    questions: 12,
    time: 15,
    topics: ['True/False/NG', 'Short Answer', 'Sentence Completion'],
    excerpt: 'Ancient mnemonic techniques and their application in modern education and everyday life.',
  },
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success',
  Medium: 'warning',
  Hard: 'danger',
}

const tips = [
  'Read questions before the passage to know what to look for',
  'Practice skimming for main ideas and scanning for specific info',
  'True/False/NG: distinguish between false and not given carefully',
  'Manage time: spend no more than 20 minutes per passage',
]

export default function ReadingPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Reading Practice</h1>
              <p className="text-slate-500">IELTS Academic & General Training Reading</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">60 min</p>
              <p className="text-xs text-slate-500 mt-1">Exam duration</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">3</p>
              <p className="text-xs text-slate-500 mt-1">Passages per test</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">40</p>
              <p className="text-xs text-slate-500 mt-1">Total questions</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Practice Passages</h2>
            <div className="space-y-4">
              {passages.map(passage => (
                <Card key={passage.id} hover>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={difficultyVariant[passage.difficulty]}>{passage.difficulty}</Badge>
                          <Badge variant="info">{passage.category}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{passage.title}</h3>
                        <p className="text-sm text-slate-500 mb-3 leading-relaxed">{passage.excerpt}</p>
                        <div className="flex flex-wrap gap-2">
                          {passage.topics.map(t => (
                            <span key={t} className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full">{t}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {passage.time}m</span>
                          <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {passage.questions}q</span>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/reading/${passage.id}`}>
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

          {/* Tips */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Reading Tips</h3>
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

            <div className="gradient-bg rounded-2xl p-6 text-white">
              <BookOpen className="w-8 h-8 mb-3 text-blue-200" />
              <h3 className="font-bold text-lg mb-2">Full Mock Test</h3>
              <p className="text-blue-100 text-sm mb-4">Take a complete 60-minute reading test with 3 passages and 40 questions.</p>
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
