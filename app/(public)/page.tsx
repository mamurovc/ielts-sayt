import Link from 'next/link'
import { ArrowRight, BookOpen, Headphones, PenLine, Mic, CheckCircle, Star, TrendingUp, Users, Award, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const skills = [
  {
    icon: BookOpen,
    title: 'Reading',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    href: '/reading',
    desc: 'Master skimming, scanning, and detailed comprehension across academic and general texts.',
    topics: ['True/False/NG', 'Matching Headings', 'Summary Completion'],
  },
  {
    icon: Headphones,
    title: 'Listening',
    color: 'text-violet-500',
    bg: 'bg-violet-50',
    href: '/listening',
    desc: 'Sharpen your ability to understand native speakers in conversations, lectures, and discussions.',
    topics: ['Multiple Choice', 'Form Completion', 'Map Labelling'],
  },
  {
    icon: PenLine,
    title: 'Writing',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    href: '/writing',
    desc: 'Develop Task 1 data description and Task 2 essay writing with expert feedback criteria.',
    topics: ['Task 1 Reports', 'Task 2 Essays', 'Cohesion & Coherence'],
  },
  {
    icon: Mic,
    title: 'Speaking',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    href: '/speaking',
    desc: 'Build fluency, vocabulary range, and confidence across all three parts of the speaking test.',
    topics: ['Part 1 Introduction', 'Part 2 Cue Card', 'Part 3 Discussion'],
  },
]

const stats = [
  { value: '50,000+', label: 'Students trained', icon: Users },
  { value: '7.5+', label: 'Average band achieved', icon: Award },
  { value: '1,200+', label: 'Practice questions', icon: BookOpen },
  { value: '95%', label: 'Student satisfaction', icon: Star },
]

const features = [
  'AI-powered practice tests with instant scoring',
  'Detailed band score analytics and progress tracking',
  'Curated vocabulary with IELTS-specific word lists',
  'Authentic exam-style questions for all 4 skills',
  'Personalized study plans based on your weak areas',
  'Full mock tests simulating the real exam',
]

const testimonials = [
  { name: 'Dilnoza T.', score: '8.0', text: "I went from 6.5 to 8.0 in just 8 weeks. The practice tests are incredibly realistic.", country: 'Uzbekistan' },
  { name: 'Akbar R.', score: '7.5', text: "The vocabulary builder and writing feedback helped me crack the 7.5 band I needed for my visa.", country: 'Uzbekistan' },
  { name: 'Malika S.', score: '7.0', text: "Best IELTS platform I've used. Clean, focused, and it actually works.", country: 'Kazakhstan' },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pt-20 pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.12),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="info" className="mb-6 px-4 py-1.5 text-sm">
            🎯 Trusted by 50,000+ IELTS candidates
          </Badge>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
            Achieve your target
            <br />
            <span className="gradient-text">IELTS band score</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Practice all four IELTS skills with authentic exam questions, track your progress with detailed analytics, and build the vocabulary you need — all in one platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" asChild>
              <Link href="/auth/register">
                Start free today <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="/practice">View practice tests</Link>
            </Button>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            {['No credit card required', 'Free practice tests', 'Instant band scores'].map(f => (
              <span key={f} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" /> {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 gradient-bg rounded-xl mb-3">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold text-slate-900">{value}</p>
                <p className="text-sm text-slate-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Master all four IELTS skills
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Comprehensive practice modules built around the actual exam format and assessment criteria.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map(({ icon: Icon, title, color, bg, href, desc, topics }) => (
              <Link key={title} href={href}>
                <Card hover className="h-full group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-5">
                      <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                        <Icon className={`w-7 h-7 ${color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-200" />
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {topics.map(t => (
                            <span key={t} className="text-xs bg-white border border-slate-200 text-slate-600 px-3 py-1 rounded-full">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Everything you need to succeed
              </h2>
              <p className="text-lg text-slate-500 mb-10 leading-relaxed">
                Our platform combines exam-authentic content with smart analytics to give you the most effective preparation experience possible.
              </p>
              <ul className="space-y-4">
                {features.map(f => (
                  <li key={f} className="flex items-start gap-3">
                    <div className="w-6 h-6 gradient-bg rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-slate-700">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button size="lg" asChild>
                  <Link href="/auth/register">Start preparing now <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-violet-600 rounded-3xl p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6" />
                  <span className="font-semibold text-lg">Your Progress</span>
                </div>
                {[
                  { skill: 'Reading', band: 7.5, pct: 88 },
                  { skill: 'Listening', band: 8.0, pct: 94 },
                  { skill: 'Writing', band: 6.5, pct: 72 },
                  { skill: 'Speaking', band: 7.0, pct: 80 },
                ].map(({ skill, band, pct }) => (
                  <div key={skill} className="mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-blue-100">{skill}</span>
                      <span className="font-bold">{band}</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
                <div className="mt-6 pt-6 border-t border-white/20 flex items-center justify-between">
                  <span className="text-blue-100 text-sm">Overall Band</span>
                  <span className="text-3xl font-bold">7.5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Students love IELTSPro</h2>
            <p className="text-lg text-slate-500">Real results from real students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, score, text, country }) => (
              <Card key={name} className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-5">"{text}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">{name}</p>
                      <p className="text-sm text-slate-400">{country}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold gradient-text">{score}</p>
                      <p className="text-xs text-slate-400">Band Score</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="gradient-bg rounded-3xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-4">Ready to achieve your band score?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-lg mx-auto">
              Join 50,000+ students preparing smarter with IELTSPro. Start for free today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild>
                <Link href="/auth/register">Create free account <ArrowRight className="w-5 h-5" /></Link>
              </Button>
              <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                <Link href="/practice">Try a practice test</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
