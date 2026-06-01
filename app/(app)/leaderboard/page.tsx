'use client'

import { useState } from 'react'
import { Trophy } from 'lucide-react'
import { bandScoreColor } from '@/lib/utils'

const tabs = [
  { id: 'all', label: 'Most Practice', icon: '🏆' },
  { id: 'reading', label: 'Reading', icon: '📖' },
  { id: 'listening', label: 'Listening', icon: '🎧' },
  { id: 'writing', label: 'Writing', icon: '✏️' },
  { id: 'speaking', label: 'Speaking', icon: '🎤' },
]

const allData = [
  { rank: 1,  name: 'Aziz Karimov',    country: '🇺🇿', sessions: 87, band: 8.5, accuracy: 94 },
  { rank: 2,  name: 'Malika Saidova',  country: '🇺🇿', sessions: 74, band: 8.0, accuracy: 91 },
  { rank: 3,  name: 'Bobur Toshmatov', country: '🇺🇿', sessions: 68, band: 7.5, accuracy: 88 },
  { rank: 4,  name: 'Dilnoza Ergasheva',country: '🇺🇿', sessions: 61, band: 7.5, accuracy: 86 },
  { rank: 5,  name: 'Jasur Nazarov',   country: '🇰🇿', sessions: 58, band: 7.0, accuracy: 82 },
  { rank: 6,  name: 'Kamola Yusupova', country: '🇺🇿', sessions: 54, band: 7.0, accuracy: 80 },
  { rank: 7,  name: 'Sardor Mirzayev', country: '🇺🇿', sessions: 49, band: 6.5, accuracy: 76 },
  { rank: 8,  name: 'Nilufar Hasanova', country: '🇹🇯', sessions: 45, band: 6.5, accuracy: 75 },
  { rank: 9,  name: 'Otabek Tursunov', country: '🇺🇿', sessions: 41, band: 6.0, accuracy: 70 },
  { rank: 10, name: 'Zulfiya Rahimova',country: '🇺🇿', sessions: 38, band: 6.0, accuracy: 68 },
  { rank: 11, name: 'Sherzod Umarov',  country: '🇺🇿', sessions: 35, band: 5.5, accuracy: 65 },
  { rank: 12, name: 'Feruza Tojiboyeva',country:'🇺🇿', sessions: 33, band: 5.5, accuracy: 63 },
  { rank: 13, name: 'Davron Xoliqov',  country: '🇰🇬', sessions: 30, band: 6.0, accuracy: 72 },
  { rank: 14, name: 'Mohira Ismoilova',country: '🇺🇿', sessions: 28, band: 7.0, accuracy: 84 },
  { rank: 15, name: 'Ulugbek Raxmatov',country: '🇺🇿', sessions: 26, band: 6.5, accuracy: 78 },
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

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className="min-h-full py-8 px-4 sm:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-3" style={{ color: 'var(--fg)' }}>
          <Trophy className="w-8 h-8 text-yellow-500" />
          IELTS Practice Leaderboard
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
          See how you stack up against other learners
        </p>
      </div>

      {/* Tabs — exact same style as reference */}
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

      {/* Table card */}
      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--card-border)', background: 'var(--card)' }}>
        {/* Table header */}
        <div className="px-6 py-4 border-b" style={{ borderColor: 'var(--card-border)' }}>
          <h2 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--fg)' }}>
            🏆 Top Performers — {tabs.find(t => t.id === activeTab)?.label}
          </h2>
        </div>

        {/* Rows */}
        <div>
          {allData.map((row, idx) => (
            <div
              key={row.rank}
              className="flex items-center gap-4 px-6 py-4 transition-colors"
              style={{
                borderBottom: idx < allData.length - 1 ? '1px solid var(--card-border)' : 'none',
                background: idx < 3 ? 'rgba(59,130,246,0.03)' : undefined,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.06)')}
              onMouseLeave={e => (e.currentTarget.style.background = idx < 3 ? 'rgba(59,130,246,0.03)' : '')}
            >
              {/* Rank */}
              <div className="w-10 flex items-center justify-center flex-shrink-0">
                <RankDisplay rank={row.rank} />
              </div>

              {/* Avatar + Name */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-9 h-9 gradient-bg rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {row.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold truncate" style={{ color: 'var(--fg)' }}>
                    {row.country} {row.name}
                  </p>
                </div>
              </div>

              {/* Stats — same layout as reference */}
              <div className="flex items-center gap-6 flex-shrink-0 text-right">
                <div>
                  <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Sessions</p>
                  <p className="text-base font-bold" style={{ color: 'var(--fg)' }}>{row.sessions}</p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Band Score</p>
                  <p className={`text-base font-bold ${bandScoreColor(row.band)}`}>{row.band}</p>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Accuracy</p>
                  <p className="text-base font-bold text-emerald-500">{row.accuracy}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 text-center border-t" style={{ borderColor: 'var(--card-border)' }}>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Leaderboard updates in real-time as you practice.{' '}
            <a href="/today" className="text-blue-500 hover:underline">Start practicing</a> to climb the ranks!
          </p>
        </div>
      </div>

      {/* Your rank */}
      <div className="mt-5 flex items-center justify-center gap-2 text-sm py-3 px-5 rounded-full mx-auto w-fit"
        style={{ background: 'var(--card)', border: '1px solid var(--card-border)', color: 'var(--muted)' }}>
        <Trophy className="w-4 h-4 text-yellow-500" />
        Your rank: <strong style={{ color: 'var(--fg)' }}>#247</strong> out of 3,420 students
      </div>
    </div>
  )
}
