'use client'

import { useState, useEffect } from 'react'
import {
  Users, MessageSquare, ThumbsUp, Pin, ChevronRight, Search,
  Trophy, PenLine, Zap, Clock, Star, Award, FileText,
  Flame, ArrowUp, CheckCircle2, X,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { createClient } from '@/lib/supabase/client'
import { bandScoreColor } from '@/lib/utils'

type LeaderRow = {
  id: string
  full_name: string
  sessions: number
  best_band: number
  streak: number
  rank: number
}

// ─── FORUM DATA ───────────────────────────────────────────────────────
const categories = [
  { name: 'General Discussion', count: 1240, icon: '💬', bg: 'bg-blue-50' },
  { name: 'Writing Feedback',   count: 834,  icon: '✏️', bg: 'bg-emerald-50' },
  { name: 'Speaking Practice',  count: 612,  icon: '🎤', bg: 'bg-orange-50' },
  { name: 'Tips & Resources',   count: 445,  icon: '💡', bg: 'bg-yellow-50' },
  { name: 'Study Partners',     count: 289,  icon: '🤝', bg: 'bg-violet-50' },
  { name: 'Success Stories',    count: 178,  icon: '🏆', bg: 'bg-red-50' },
]

const posts = [
  { id: 1, pinned: true,  title: 'How I improved from Band 6.0 to 8.0 in 3 months',                 author: 'Aziz K.',   category: 'Success Stories',    replies: 47, likes: 132, time: '2 hours ago',  preview: 'I want to share my journey and the strategies that worked for me. First, I focused heavily on reading...' },
  { id: 2, pinned: false, title: 'Writing Task 2 feedback needed — "Technology & Privacy"',          author: 'Malika S.', category: 'Writing Feedback',   replies: 12, likes: 8,   time: '5 hours ago',  preview: 'Could someone please review my essay? I\'m targeting Band 7 and not sure about my cohesion...' },
  { id: 3, pinned: false, title: 'Looking for a speaking partner — targeting 7.0',                   author: 'Bobur T.',  category: 'Study Partners',     replies: 6,  likes: 4,   time: '1 day ago',    preview: 'I practice every evening for about 30 minutes. Looking for someone at a similar level...' },
  { id: 4, pinned: false, title: 'Best resources for True/False/Not Given questions',                author: 'Dilnoza E.',category: 'Tips & Resources',   replies: 23, likes: 67,  time: '2 days ago',   preview: 'I compiled a list of the most effective techniques that helped me score 8 on reading...' },
  { id: 5, pinned: false, title: 'Weekly speaking practice session — everyone welcome!',             author: 'Jasur N.',  category: 'Speaking Practice',  replies: 31, likes: 45,  time: '3 days ago',   preview: 'Join us every Saturday at 6pm (UZT) for a group speaking session on Zoom. All levels welcome...' },
]

const categoryBadge: Record<string, 'info' | 'success' | 'warning' | 'danger' | 'default'> = {
  'Success Stories':    'warning',
  'Writing Feedback':   'success',
  'Study Partners':     'info',
  'Tips & Resources':   'warning',
  'Speaking Practice':  'danger',
  'General Discussion': 'default',
}

// ─── ESSAY DATA ───────────────────────────────────────────────────────
const essays = [
  {
    id: 1, author: 'Aziz K.', task: 'Task 2',
    topic: 'Do the advantages of studying abroad outweigh the disadvantages?',
    preview: 'In recent years, the trend of students pursuing education in foreign countries has grown significantly. While there are undeniable benefits to this practice, critics argue that the drawbacks are equally significant...',
    wordCount: 293, band: 7.5, time: '2 hours ago', comments: 4, likes: 18,
    tags: ['Education', 'Opinion Essay'],
    feedback: 'Great coherence and cohesion. Expand your grammatical range for Band 8.',
  },
  {
    id: 2, author: 'Malika S.', task: 'Task 2',
    topic: 'Technology is making communication easier but less meaningful. Agree or disagree?',
    preview: 'The rapid advancement of technology has undeniably transformed the way people communicate with each other. Whilst some argue that modern tools have simplified communication...',
    wordCount: 278, band: 7.0, time: '5 hours ago', comments: 7, likes: 12,
    tags: ['Technology', 'Opinion Essay'],
    feedback: 'Good arguments overall. Include more specific real-world examples.',
  },
  {
    id: 3, author: 'Bobur T.', task: 'Task 1',
    topic: 'The chart shows internet usage in different age groups over a 10-year period.',
    preview: 'The bar chart illustrates the percentage of internet users across four age categories from 2010 to 2020. Overall, usage increased across all groups, with younger demographics showing the highest rates...',
    wordCount: 185, band: 6.5, time: '1 day ago', comments: 2, likes: 8,
    tags: ['Data Description', 'Bar Chart'],
    feedback: 'Good overview and structure. Include more specific data comparisons.',
  },
  {
    id: 4, author: 'Dilnoza E.', task: 'Task 2',
    topic: 'Should governments spend money on space exploration or focus on Earth\'s problems?',
    preview: 'Space exploration has long been a subject of intense debate regarding allocation of public funds. On one hand, investing in space research has yielded remarkable technological advances that benefit society...',
    wordCount: 312, band: 8.0, time: '2 days ago', comments: 11, likes: 34,
    tags: ['Science', 'Discuss Both Views'],
    feedback: 'Excellent vocabulary and sophisticated arguments. Band 8 quality writing!',
  },
]

// ─── DAILY CHALLENGE DATA ─────────────────────────────────────────────
const dailyChallenge = {
  date: 'Monday, June 2',
  skill: 'Writing', taskType: 'Task 2', difficulty: 'Intermediate', points: 150, hoursLeft: 12, submissions: 142,
  prompt: `Some people think that the government should provide free internet access for all citizens. Others believe that individuals should pay for it themselves.\n\nDiscuss both views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
}

const pastChallenges = [
  { date: 'Sunday',   skill: 'Speaking', taskType: 'Part 2', topic: 'Describe a place you would like to visit',              points: 100, completed: true,  band: 7.0 },
  { date: 'Saturday', skill: 'Writing',  taskType: 'Task 1', topic: 'Describe the changes in energy sources in the pie chart',points: 100, completed: true,  band: 6.5 },
  { date: 'Friday',   skill: 'Reading',  taskType: 'Practice',topic: 'Matching headings: Climate Change article',             points: 80,  completed: false, band: null },
]

// ─── SHARED COMPONENTS ────────────────────────────────────────────────
function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: string; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-all -mb-px whitespace-nowrap ${
        active
          ? 'border-blue-500 text-blue-600'
          : 'border-transparent text-slate-500 hover:text-slate-700'
      }`}
    >
      <span>{icon}</span> {label}
    </button>
  )
}

// ─── FORUM TAB ────────────────────────────────────────────────────────
function ForumTab() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filtered = posts.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase())
    const matchCat = !activeCategory || p.category === activeCategory
    return matchSearch && matchCat
  })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search discussions..."
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Active filter chip */}
        {activeCategory && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Filtered by:</span>
            <button
              onClick={() => setActiveCategory(null)}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition-colors"
            >
              {activeCategory} <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {filtered.map(post => (
          <Card key={post.id} hover>
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 gradient-bg rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {post.author[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    {post.pinned && (
                      <span className="flex items-center gap-1 text-xs text-blue-500 font-medium">
                        <Pin className="w-3 h-3" /> Pinned
                      </span>
                    )}
                    <Badge variant={categoryBadge[post.category] ?? 'default'} className="text-xs">
                      {post.category}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1 hover:text-blue-600 cursor-pointer transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-1 mb-3">{post.preview}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="font-medium text-slate-600">{post.author}</span>
                    <span>{post.time}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" /> {post.replies}</span>
                    <span className="flex items-center gap-1"><ThumbsUp className="w-3.5 h-3.5" /> {post.likes}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0 mt-1" />
              </div>
            </CardContent>
          </Card>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No discussions found</p>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-blue-500" />
              <h3 className="font-bold text-slate-900">Community</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xl font-bold text-slate-900">3,420</p>
                <p className="text-xs text-slate-400">Members</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xl font-bold text-slate-900">142</p>
                <p className="text-xs text-slate-400">Online now</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <h3 className="font-bold text-slate-900 mb-3">Categories</h3>
            <ul className="space-y-1">
              {categories.map(({ name, count, icon, bg }) => (
                <li key={name}>
                  <button
                    onClick={() => setActiveCategory(activeCategory === name ? null : name)}
                    className={`flex items-center gap-3 w-full p-2 rounded-lg transition-colors text-left group ${
                      activeCategory === name ? 'bg-blue-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center text-base`}>
                      {icon}
                    </span>
                    <span className="flex-1 text-sm text-slate-700 group-hover:text-slate-900">{name}</span>
                    <span className="text-xs text-slate-400">{count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ─── LEADERBOARD TAB ─────────────────────────────────────────────────
function LeaderboardTab() {
  const [rows, setRows] = useState<LeaderRow[]>([])
  const [loading, setLoading] = useState(true)
  const [myId, setMyId] = useState<string | null>(null)
  const [myRank, setMyRank] = useState<number | null>(null)

  useEffect(() => {
    createClient().auth.getUser().then(({ data }) => setMyId(data.user?.id ?? null))
  }, [])

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data } = await supabase
        .from('leaderboard_view')
        .select('*')
        .order('rank', { ascending: true })
        .limit(10)
      setRows((data as LeaderRow[]) ?? [])
      setLoading(false)
    }
    load()
  }, [])

  useEffect(() => {
    if (!myId || rows.length === 0) return
    const me = rows.find(r => r.id === myId)
    setMyRank(me?.rank ?? null)
  }, [myId, rows])

  const top3 = rows.slice(0, 3)
  const rest = rows.slice(3)

  if (loading) {
    return (
      <div className="max-w-3xl py-16 flex justify-center">
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (rows.length === 0) {
    return (
      <div className="max-w-3xl text-center py-16">
        <Trophy className="w-10 h-10 mx-auto mb-3 opacity-20" style={{ color: 'var(--muted)' }} />
        <p className="font-medium" style={{ color: 'var(--fg)' }}>No rankings yet</p>
        <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
          Be the first — complete a practice session!
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Podium — top 3 */}
      {top3.length >= 3 && (
        <div className="flex items-end justify-center gap-4 pb-2">
          {[top3[1], top3[0], top3[2]].map((row, i) => {
            const podiumHeight = ['h-24', 'h-32', 'h-20'][i]
            const medals = ['🥈', '🥇', '🥉']
            return (
              <div key={row.id} className="flex flex-col items-center">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-lg mb-2">
                  {row.full_name[0].toUpperCase()}
                </div>
                <p className="text-xs font-semibold text-slate-700 mb-0.5 truncate max-w-[80px] text-center">{row.full_name}</p>
                <p className={`text-sm font-bold mb-2 ${row.best_band > 0 ? bandScoreColor(row.best_band) : 'text-slate-400'}`}>
                  {row.best_band > 0 ? `Band ${row.best_band}` : '—'}
                </p>
                <div className={`${podiumHeight} w-20 gradient-bg rounded-t-xl flex items-start justify-center pt-2`}>
                  <span className="text-2xl">{medals[i]}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Ranks 4+ */}
      {rest.length > 0 && (
        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--card-border)', background: 'var(--card)' }}>
          {rest.map((row, idx) => (
            <div
              key={row.id}
              className="flex items-center gap-4 px-6 py-3.5 transition-colors cursor-default"
              style={{ borderBottom: idx < rest.length - 1 ? '1px solid var(--card-border)' : 'none' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.06)')}
              onMouseLeave={e => (e.currentTarget.style.background = '')}
            >
              <span className="w-8 text-center text-sm font-bold" style={{ color: 'var(--muted)' }}>#{row.rank}</span>
              <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {row.full_name[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: 'var(--fg)' }}>{row.full_name}</p>
              </div>
              <div className="flex items-center gap-5 text-right flex-shrink-0">
                <div>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>Sessions</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--fg)' }}>{row.sessions}</p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>Band</p>
                  <p className={`text-sm font-bold ${row.best_band > 0 ? bandScoreColor(row.best_band) : ''}`}>
                    {row.best_band > 0 ? row.best_band : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>Streak</p>
                  <p className="text-sm font-bold text-orange-500">
                    {row.streak > 0 ? `🔥 ${row.streak}` : '—'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Your rank */}
      {myRank !== null && (
        <div
          className="flex items-center justify-center gap-2 text-sm py-3 px-5 rounded-full mx-auto w-fit"
          style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--muted)' }}
        >
          <Trophy className="w-4 h-4 text-yellow-500" />
          Your rank: <strong style={{ color: 'var(--fg)' }}>#{myRank}</strong>
        </div>
      )}
    </div>
  )
}

// ─── ESSAY TAB ────────────────────────────────────────────────────────
function EssayTab({ onShareClick }: { onShareClick: () => void }) {
  const [filter, setFilter] = useState<'all' | 'task1' | 'task2'>('all')

  const filtered = essays.filter(e => {
    if (filter === 'task1') return e.task === 'Task 1'
    if (filter === 'task2') return e.task === 'Task 2'
    return true
  })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-4">
        {/* Filter */}
        <div className="flex gap-2 flex-wrap">
          {(['all', 'task1', 'task2'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={
                filter === f
                  ? { background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', color: '#fff' }
                  : { background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--muted)' }
              }
            >
              {f === 'all' ? 'All Essays' : f === 'task1' ? 'Task 1' : 'Task 2'}
            </button>
          ))}
        </div>

        {filtered.map(essay => (
          <Card key={essay.id} hover>
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 gradient-bg rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {essay.author[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <Badge variant="info" className="text-xs">{essay.task}</Badge>
                    {essay.tags.map(tag => (
                      <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1 hover:text-blue-600 cursor-pointer transition-colors">
                    {essay.topic}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-2">{essay.preview}</p>

                  {essay.feedback && (
                    <div className="bg-blue-50 rounded-lg px-3 py-2 mb-3 flex items-start gap-2">
                      <Star className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-blue-700">{essay.feedback}</p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
                    <span className="font-medium text-slate-600">{essay.author}</span>
                    <span>{essay.time}</span>
                    <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> {essay.wordCount} words</span>
                    <span className={`font-bold ${bandScoreColor(essay.band)}`}>Band {essay.band}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" /> {essay.comments}</span>
                    <span className="flex items-center gap-1"><ThumbsUp className="w-3.5 h-3.5" /> {essay.likes}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0 mt-1" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        <Card>
          <CardContent className="p-5">
            <h3 className="font-bold text-slate-900 mb-1">Share Your Essay</h3>
            <p className="text-sm text-slate-500 mb-4">Get feedback from the community</p>
            <Button className="w-full" onClick={onShareClick}>
              <PenLine className="w-4 h-4" /> Share Essay
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <h3 className="font-bold text-slate-900 mb-3">Essay Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Total Shared</span>
                <span className="font-semibold text-slate-900">1,234</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Avg Band Score</span>
                <span className="font-semibold text-emerald-600">6.8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">This Week</span>
                <span className="font-semibold text-blue-600">+47 essays</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ─── DAILY CHALLENGE TAB ─────────────────────────────────────────────
function ChallengeTab() {
  const [answer, setAnswer] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-5">
        {/* Today's challenge */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <Badge variant="info">{dailyChallenge.skill}</Badge>
                  <Badge variant="default">{dailyChallenge.taskType}</Badge>
                  <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    {dailyChallenge.difficulty}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">Today&apos;s Challenge</h2>
                <p className="text-sm text-slate-500">{dailyChallenge.date}</p>
              </div>
              <div className="text-right flex-shrink-0 space-y-1">
                <div className="flex items-center gap-1 text-orange-500 text-sm font-semibold justify-end">
                  <Clock className="w-4 h-4" /> {dailyChallenge.hoursLeft}h left
                </div>
                <div className="flex items-center gap-1 text-emerald-600 text-sm font-semibold justify-end">
                  <Award className="w-4 h-4" /> +{dailyChallenge.points} pts
                </div>
                <p className="text-xs text-slate-400">{dailyChallenge.submissions} submitted</p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 mb-5">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{dailyChallenge.prompt}</p>
            </div>

            {!submitted ? (
              <>
                <textarea
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  rows={9}
                  placeholder="Start writing your response here… (minimum 250 words)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all mb-3"
                />
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className={`text-xs font-medium ${wordCount >= 250 ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {wordCount} / 250 words minimum
                  </span>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" onClick={() => setAnswer('')}>Clear</Button>
                    <Button size="sm" onClick={() => { if (wordCount > 0) setSubmitted(true) }}>
                      <Zap className="w-4 h-4" /> Submit &amp; Get AI Feedback
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-emerald-50 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-emerald-800">Submitted successfully!</p>
                    <p className="text-sm text-emerald-600">AI feedback will be ready in ~30 seconds</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-lg font-bold text-blue-600">7.0</p>
                    <p className="text-xs text-slate-500">Est. Band</p>
                  </div>
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-lg font-bold text-slate-900">{wordCount}</p>
                    <p className="text-xs text-slate-500">Words</p>
                  </div>
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-lg font-bold text-emerald-600">+{dailyChallenge.points}</p>
                    <p className="text-xs text-slate-500">Points</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Past challenges */}
        <div>
          <h3 className="font-bold text-slate-900 mb-3">Past Challenges</h3>
          <div className="space-y-3">
            {pastChallenges.map((c, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      c.completed ? 'bg-emerald-100' : 'bg-slate-100'
                    }`}>
                      {c.completed
                        ? <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        : <Clock className="w-5 h-5 text-slate-400" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{c.topic}</p>
                      <p className="text-xs text-slate-500">{c.date} · {c.skill} {c.taskType} · +{c.points} pts</p>
                    </div>
                    {c.completed && c.band != null
                      ? <span className={`text-sm font-bold flex-shrink-0 ${bandScoreColor(c.band)}`}>Band {c.band}</span>
                      : <span className="text-xs text-slate-400 flex-shrink-0">Missed</span>
                    }
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        {/* Streak */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5 text-orange-500" />
              <h3 className="font-bold text-slate-900">Your Streak</h3>
            </div>
            <p className="text-4xl font-bold text-orange-500 mb-0.5">🔥 12</p>
            <p className="text-sm text-slate-500 mb-3">days in a row</p>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className={`h-5 rounded-sm ${i < 5 ? 'bg-orange-400' : 'bg-slate-100'}`} />
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>Mon</span><span>Sun</span>
            </div>
          </CardContent>
        </Card>

        {/* Points */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-5 h-5 text-yellow-500" />
              <h3 className="font-bold text-slate-900">Your Points</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-0.5">1,450</p>
            <p className="text-sm text-emerald-600 flex items-center gap-1 mb-3">
              <ArrowUp className="w-3.5 h-3.5" /> +150 this week
            </p>
            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500 mb-2">Badges</p>
              <div className="flex gap-2">
                <span className="text-2xl" title="5-day streak earned">🔥</span>
                <span className="text-2xl opacity-25" title="30-day streak (locked)">⚡</span>
                <span className="text-2xl opacity-25" title="100 submissions (locked)">🏆</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Community stats */}
        <Card>
          <CardContent className="p-5">
            <h3 className="font-bold text-slate-900 mb-3">Today&apos;s Stats</h3>
            <div className="space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Participants</span>
                <span className="font-semibold text-slate-900">{dailyChallenge.submissions}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Avg Band</span>
                <span className="font-semibold text-blue-600">6.7</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Total Challenges</span>
                <span className="font-semibold text-slate-900">48</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ─── ESSAY SHARE MODAL ────────────────────────────────────────────────
function EssayShareModal({ onClose }: { onClose: () => void }) {
  const [task, setTask] = useState<'Task 1' | 'Task 2'>('Task 2')
  const [topic, setTopic] = useState('')
  const [content, setContent] = useState('')
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl shadow-2xl" style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}>
        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'var(--card-border)' }}>
          <h2 className="text-lg font-bold" style={{ color: 'var(--fg)' }}>Share Your Essay</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex gap-2">
            {(['Task 1', 'Task 2'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTask(t)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={
                  task === t
                    ? { background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', color: '#fff' }
                    : { background: 'var(--muted-bg)', border: '1px solid var(--card-border)', color: 'var(--muted)' }
                }
              >
                {t}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            placeholder="Essay topic / question…"
            className="w-full h-11 px-4 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--fg)' }}
          />
          <div className="relative">
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={10}
              placeholder="Paste or type your essay here…"
              className="w-full rounded-xl border px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--fg)' }}
            />
            <span className="absolute bottom-3 right-4 text-xs" style={{ color: 'var(--muted)' }}>
              {wordCount} words
            </span>
          </div>
        </div>
        <div className="flex gap-3 p-6 pt-0">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={onClose}>
            <PenLine className="w-4 h-4" /> Share &amp; Get Feedback
          </Button>
        </div>
      </div>
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────
type Tab = 'forum' | 'leaderboard' | 'essays' | 'challenge'

const tabs: { id: Tab; icon: string; label: string }[] = [
  { id: 'forum',       icon: '💬', label: 'Forum' },
  { id: 'leaderboard', icon: '🏆', label: 'Leaderboard' },
  { id: 'essays',      icon: '✏️', label: 'Essay Sharing' },
  { id: 'challenge',   icon: '⚡', label: 'Daily Challenge' },
]

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<Tab>('forum')
  const [showShareModal, setShowShareModal] = useState(false)

  return (
    <div className="min-h-full py-8 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Community</h1>
          <p className="text-slate-500 mt-1">Connect, share, and learn together</p>
        </div>
        {activeTab === 'forum' && (
          <Button><MessageSquare className="w-4 h-4" /> New Post</Button>
        )}
        {activeTab === 'essays' && (
          <Button onClick={() => setShowShareModal(true)}>
            <PenLine className="w-4 h-4" /> Share Essay
          </Button>
        )}
      </div>

      {/* Tab navigation */}
      <div className="flex gap-0 border-b border-slate-200 mb-6 overflow-x-auto">
        {tabs.map(tab => (
          <TabButton
            key={tab.id}
            active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            icon={tab.icon}
            label={tab.label}
          />
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'forum'       && <ForumTab />}
      {activeTab === 'leaderboard' && <LeaderboardTab />}
      {activeTab === 'essays'      && <EssayTab onShareClick={() => setShowShareModal(true)} />}
      {activeTab === 'challenge'   && <ChallengeTab />}

      {/* Essay share modal */}
      {showShareModal && <EssayShareModal onClose={() => setShowShareModal(false)} />}
    </div>
  )
}
