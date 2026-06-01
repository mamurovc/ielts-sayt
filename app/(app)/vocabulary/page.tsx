import Link from 'next/link'
import { BookMarked, ChevronRight, Zap, GraduationCap, Brain } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const categories = [
  {
    id: 'environment',
    name: 'Environment',
    icon: '🌍',
    wordCount: 45,
    difficulty: 'Intermediate',
    sample: ['sustainable', 'biodiversity', 'deforestation', 'renewable', 'emissions'],
    color: 'bg-emerald-50 border-emerald-200',
    iconBg: 'bg-emerald-100',
  },
  {
    id: 'technology',
    name: 'Technology',
    icon: '💻',
    wordCount: 52,
    difficulty: 'Advanced',
    sample: ['automation', 'algorithm', 'surveillance', 'innovation', 'disruption'],
    color: 'bg-blue-50 border-blue-200',
    iconBg: 'bg-blue-100',
  },
  {
    id: 'health',
    name: 'Health & Medicine',
    icon: '🏥',
    wordCount: 38,
    difficulty: 'Intermediate',
    sample: ['epidemic', 'pharmaceutical', 'metabolism', 'chronic', 'sedentary'],
    color: 'bg-red-50 border-red-200',
    iconBg: 'bg-red-100',
  },
  {
    id: 'education',
    name: 'Education',
    icon: '📚',
    wordCount: 41,
    difficulty: 'Beginner',
    sample: ['curriculum', 'pedagogy', 'assessment', 'literacy', 'scholarship'],
    color: 'bg-yellow-50 border-yellow-200',
    iconBg: 'bg-yellow-100',
  },
  {
    id: 'economics',
    name: 'Economics & Finance',
    icon: '💹',
    wordCount: 49,
    difficulty: 'Advanced',
    sample: ['inflation', 'recession', 'fiscal', 'expenditure', 'monopoly'],
    color: 'bg-violet-50 border-violet-200',
    iconBg: 'bg-violet-100',
  },
  {
    id: 'society',
    name: 'Society & Culture',
    icon: '🏛️',
    wordCount: 44,
    difficulty: 'Intermediate',
    sample: ['globalisation', 'inequality', 'demographics', 'assimilation', 'migration'],
    color: 'bg-orange-50 border-orange-200',
    iconBg: 'bg-orange-100',
  },
]

const featuredWords = [
  { word: 'Consequently', type: 'adv', definition: 'As a result; therefore', example: 'The factory was closed; consequently, hundreds lost their jobs.' },
  { word: 'Proliferation', type: 'n', definition: 'Rapid increase in numbers', example: 'The proliferation of social media has changed communication.' },
  { word: 'Detrimental', type: 'adj', definition: 'Causing harm or damage', example: 'Excessive screen time can be detrimental to children\'s development.' },
  { word: 'Mitigate', type: 'v', definition: 'To make less severe or serious', example: 'Governments must act now to mitigate the effects of climate change.' },
  { word: 'Empirical', type: 'adj', definition: 'Based on observation or evidence', example: 'The study produced empirical evidence supporting the theory.' },
]

const difficultyVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  Beginner: 'success', Intermediate: 'warning', Advanced: 'danger',
}

export default function VocabularyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <BookMarked className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Vocabulary Builder</h1>
              <p className="text-slate-500">Master the academic vocabulary needed for IELTS success</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">269</p>
              <p className="text-xs text-slate-500 mt-1">Total words</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">6</p>
              <p className="text-xs text-slate-500 mt-1">Categories</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">3</p>
              <p className="text-xs text-slate-500 mt-1">Difficulty levels</p>
            </div>
          </div>
        </div>

        {/* Word of the day / featured */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Featured Words</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {featuredWords.map(({ word, type, definition, example }) => (
              <Card key={word} className="hover:border-indigo-200 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-slate-900">{word}</span>
                    <Badge variant="info">{type}</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{definition}</p>
                  <p className="text-xs text-slate-400 italic leading-relaxed">"{example}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Study modes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            { icon: Zap, title: 'Flashcards', desc: 'Quick review with spaced repetition', color: 'text-yellow-500', bg: 'bg-yellow-50', href: '/vocabulary/flashcards' },
            { icon: Brain, title: 'Quiz Mode', desc: 'Test yourself with fill-in-the-blank', color: 'text-blue-500', bg: 'bg-blue-50', href: '/vocabulary/quiz' },
            { icon: GraduationCap, title: 'Learn Mode', desc: 'Study definitions and example sentences', color: 'text-emerald-500', bg: 'bg-emerald-50', href: '/vocabulary/learn' },
          ].map(({ icon: Icon, title, desc, color, bg, href }) => (
            <Link key={title} href={href}>
              <Card hover className="border border-slate-100">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-500">{desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 ml-auto" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Categories */}
        <h2 className="text-xl font-bold text-slate-900 mb-4">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(cat => (
            <Link key={cat.id} href={`/vocabulary/${cat.id}`}>
              <Card hover className={`border ${cat.color}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 ${cat.iconBg} rounded-xl flex items-center justify-center text-2xl`}>
                        {cat.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{cat.name}</h3>
                        <p className="text-sm text-slate-500">{cat.wordCount} words</p>
                      </div>
                    </div>
                    <Badge variant={difficultyVariant[cat.difficulty]}>{cat.difficulty}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.sample.map(w => (
                      <span key={w} className="text-xs bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{w}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-end mt-4">
                    <Button variant="ghost" size="sm" className="text-slate-500">
                      Study now <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
