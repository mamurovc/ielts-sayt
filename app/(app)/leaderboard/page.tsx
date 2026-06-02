'use client'

import { useState, useEffect } from 'react'
import { Trophy } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { bandScoreColor } from '@/lib/utils'

type LeaderboardRow = {
  id: string
  full_name: string
  sessions: number
  best_band: number
  streak: number
  rank: number
}

type SkillRow = {
  user_id: string
  full_name: string
  sessions: number
  best_band: number
  streak: number
  rank: number
}

const tabs = [
  { id: 'all',       label: 'Most Practice', icon: '🏆' },
  { id: 'reading',   label: 'Reading',        icon: '📖' },
  { id: 'listening', label: 'Listening',      icon: '🎧' },
  { id: 'writing',   label: 'Writing',        icon: '✏️' },
  { id: 'speaking',  label: 'Speaking',       icon: '🎤' },
]

function RankDisplay({ rank }: { rank: number }) {
  if (rank === 1) return <span className="text-2xl">🥇</span>
  if (rank === 2) return <span className="text-2xl">🥈</span>
  if (rank === 3) return <span className="text-2xl">🥉</span>
  return (
    <span className="text-base font-bold w-8 text-center" style={{ color: 'var(--muted)' }}>
      #{rank}
    </span>
  )
}

function EmptyState() {
  return (
    <div className="py-16 text-center">
      <Trophy className="w-10 h-10 mx-auto mb-3 opacity-20" style={{ color: 'var(--muted)' }} />
      <p className="font-medium" style={{ color: 'var(--fg)' }}>No results yet</p>
      <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
        Complete a practice session to appear here.
      </p>
    </div>
  )
}

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [rows, setRows] = useState<LeaderboardRow[] | SkillRow[]>([])
  const [loading, setLoading] = useState(true)
  const [myId, setMyId] = useState<string | null>(null)
  const [myRank, setMyRank] = useState<number | null>(null)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    createClient().auth.getUser().then(({ data }) => setMyId(data.user?.id ?? null))
  }, [])

  useEffect(() => {
    const supabase = createClient()
    setLoading(true)

    async function load() {
      if (activeTab === 'all') {
        const { data } = await supabase
          .from('leaderboard_view')
          .select('*')
          .order('rank', { ascending: true })
          .limit(20)

        const { count } = await supabase
          .from('profiles')
          .select('*', { count: 'exact', head: true })

        setRows(data ?? [])
        setTotal(count ?? 0)

        if (myId && data) {
          const me = (data as LeaderboardRow[]).find(r => r.id === myId)
          setMyRank(me?.rank ?? null)
        }
      } else {
        const { data } = await supabase
          .from('leaderboard_by_skill')
          .select('*')
          .eq('skill', activeTab)
          .order('rank', { ascending: true })
          .limit(20)

        setRows(data ?? [])

        if (myId && data) {
          const me = (data as SkillRow[]).find(r => r.user_id === myId)
          setMyRank(me?.rank ?? null)
        }
      }

      setLoading(false)
    }

    load()
  }, [activeTab, myId])

  const displayRows = rows as (LeaderboardRow & SkillRow)[]

  return (
    <div className="min-h-full py-8 px-4 sm:px-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-3" style={{ color: 'var(--fg)' }}>
          <Trophy className="w-8 h-8 text-yellow-500" />
          IELTS Practice Leaderboard
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
          Rankings update automatically as you practice
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 flex-wrap mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-150"
            style={
              activeTab === tab.id
                ? { background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', color: '#fff' }
                : { background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--muted)' }
            }
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--card-border)', background: 'var(--card)' }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: 'var(--card-border)' }}>
          <h2 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--fg)' }}>
            🏆 {tabs.find(t => t.id === activeTab)?.label}
          </h2>
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <div className="inline-block w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : displayRows.length === 0 ? (
          <EmptyState />
        ) : (
          <div>
            {displayRows.map((row, idx) => {
              const isMe = myId && (row.id === myId || row.user_id === myId)
              return (
                <div
                  key={row.id ?? row.user_id}
                  className="flex items-center gap-4 px-6 py-4 transition-colors"
                  style={{
                    borderBottom: idx < displayRows.length - 1 ? '1px solid var(--card-border)' : 'none',
                    background: isMe
                      ? 'rgba(59,130,246,0.08)'
                      : idx < 3 ? 'rgba(59,130,246,0.03)' : undefined,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.06)')}
                  onMouseLeave={e => (e.currentTarget.style.background =
                    isMe ? 'rgba(59,130,246,0.08)' : idx < 3 ? 'rgba(59,130,246,0.03)' : '')}
                >
                  <div className="w-10 flex items-center justify-center flex-shrink-0">
                    <RankDisplay rank={row.rank} />
                  </div>

                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 gradient-bg rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                      {(row.full_name ?? '?')[0].toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold truncate" style={{ color: 'var(--fg)' }}>
                        {row.full_name}
                        {isMe && <span className="ml-2 text-xs text-blue-500 font-normal">(you)</span>}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 flex-shrink-0 text-right">
                    <div>
                      <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Sessions</p>
                      <p className="text-base font-bold" style={{ color: 'var(--fg)' }}>{row.sessions}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Best Band</p>
                      <p className={`text-base font-bold ${row.best_band > 0 ? bandScoreColor(row.best_band) : ''}`}>
                        {row.best_band > 0 ? row.best_band : '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Streak</p>
                      <p className="text-base font-bold text-orange-500">
                        {row.streak > 0 ? `🔥 ${row.streak}` : '—'}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="px-6 py-3 text-center border-t" style={{ borderColor: 'var(--card-border)' }}>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Rankings update in real-time.{' '}
            <a href="/today" className="text-blue-500 hover:underline">Start practicing</a> to climb the ranks!
          </p>
        </div>
      </div>

      {/* Your rank */}
      {myRank !== null && (
        <div
          className="mt-5 flex items-center justify-center gap-2 text-sm py-3 px-5 rounded-full mx-auto w-fit"
          style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--muted)' }}
        >
          <Trophy className="w-4 h-4 text-yellow-500" />
          Your rank:{' '}
          <strong style={{ color: 'var(--fg)' }}>#{myRank}</strong>
          {total > 0 && <> out of <strong style={{ color: 'var(--fg)' }}>{total}</strong> students</>}
        </div>
      )}
    </div>
  )
}
