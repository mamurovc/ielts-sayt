import Link from 'next/link'
import { BookMarked, ChevronRight, Zap, GraduationCap, Brain } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { vocabularyWords } from '@/lib/data/vocabulary-words'

const categories = [
  { id: 'environment',        name: 'Environment',           icon: '🌍', difficulty: 'Intermediate', color: 'bg-emerald-50 border-emerald-200', iconBg: 'bg-emerald-100' },
  { id: 'technology',         name: 'Technology',            icon: '💻', difficulty: 'Advanced',     color: 'bg-blue-50 border-blue-200',       iconBg: 'bg-blue-100'    },
  { id: 'health',             name: 'Health & Medicine',     icon: '🏥', difficulty: 'Intermediate', color: 'bg-red-50 border-red-200',         iconBg: 'bg-red-100'     },
  { id: 'education',          name: 'Education',             icon: '📚', difficulty: 'Beginner',     color: 'bg-yellow-50 border-yellow-200',   iconBg: 'bg-yellow-100'  },
  { id: 'economics',          name: 'Economics & Society',   icon: '💹', difficulty: 'Advanced',     color: 'bg-violet-50 border-violet-200',   iconBg: 'bg-violet-100'  },
  { id: 'government',         name: 'Government & Politics', icon: '🏛️', difficulty: 'Intermediate', color: 'bg-slate-50 border-slate-200',     iconBg: 'bg-slate-100'   },
  { id: 'science',            name: 'Science & Research',    icon: '🔬', difficulty: 'Advanced',     color: 'bg-indigo-50 border-indigo-200',   iconBg: 'bg-indigo-100'  },
  { id: 'culture',            name: 'Culture & Society',     icon: '🌐', difficulty: 'Intermediate', color: 'bg-orange-50 border-orange-200',   iconBg: 'bg-orange-100'  },
]

const featuredWords = vocabularyWords.slice(0, 5).map(w => ({
  word: w.word,
  type: w.partOfSpeech.slice(0, 4),
  definition: w.definition,
  example: w.example,
}))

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
              <p className="text-2xl font-bold text-indigo-600">{vocabularyWords.length}</p>
              <p className="text-xs text-slate-500 mt-1">Jami so&apos;zlar</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">{categories.length}</p>
              <p className="text-xs text-slate-500 mt-1">Kategoriyalar</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">3</p>
              <p className="text-xs text-slate-500 mt-1">Qiyinlik darajasi</p>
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
          {categories.map(cat => {
            const catWords = vocabularyWords.filter(w => w.category === cat.id)
            const sample = catWords.slice(0, 5).map(w => w.word)
            return (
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
                          <p className="text-sm text-slate-500">{catWords.length} so&apos;z</p>
                        </div>
                      </div>
                      <Badge variant={difficultyVariant[cat.difficulty]}>{cat.difficulty}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {sample.map(w => (
                        <span key={w} className="text-xs bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{w}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-end mt-4">
                      <Button variant="ghost" size="sm" className="text-slate-500">
                        O&apos;rganish <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
