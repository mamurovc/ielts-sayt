import Link from 'next/link'
import { Check, X, Zap, Crown, BookOpen, ArrowRight, Shield, Headphones } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Narxlar — IELTSPro',
  description: 'IELTSPro tariflarini tanlang. Bepuldan Premiumgacha — har bir o\'quvchi uchun mos variant.',
}

// ─── Plan definitions ─────────────────────────────────────────────────
const plans = [
  {
    id: 'free',
    name: 'Free',
    nameUz: 'Bepul',
    icon: BookOpen,
    badge: null,
    price: null,
    priceLabel: 'Bepul',
    period: 'har doim',
    desc: 'IELTS ga birinchi marta tayyorlanuvchilar uchun',
    cta: 'Bepul boshlash',
    href: '/auth/register',
    featured: false,
    features: [
      { label: 'Oyiga 3 ta test',         ok: true  },
      { label: 'Vocabulary (basic)',       ok: true  },
      { label: 'Progress tracking',       ok: true  },
      { label: 'Barcha bo\'limlar',       ok: false },
      { label: 'AI tavsiyalar',           ok: false },
      { label: 'Mock exams',              ok: false },
      { label: 'Cheksiz testlar',         ok: false },
      { label: 'Shaxsiy study plan',      ok: false },
      { label: 'Priority support',        ok: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    nameUz: 'Pro',
    icon: Zap,
    badge: 'Eng mashhur',
    price: 29000,
    priceLabel: '29,000',
    period: 'so\'m / oy',
    desc: 'Jiddiy tayyorlanuvchilar uchun ideal tanlov',
    cta: 'Pro ga o\'tish',
    href: '/auth/register?plan=pro',
    featured: true,
    features: [
      { label: 'Oyiga 15 ta test',        ok: true  },
      { label: 'Vocabulary (to\'liq)',    ok: true  },
      { label: 'Progress tracking',       ok: true  },
      { label: 'Barcha bo\'limlar',       ok: true  },
      { label: 'AI tavsiyalar',           ok: true  },
      { label: 'Mock exams',              ok: true  },
      { label: 'Cheksiz testlar',         ok: false },
      { label: 'Shaxsiy study plan',      ok: false },
      { label: 'Priority support',        ok: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    nameUz: 'Premium',
    icon: Crown,
    badge: 'Maksimal natija',
    price: 59000,
    priceLabel: '59,000',
    period: 'so\'m / oy',
    desc: 'Maqsadli band scorega tezroq yetishni xohlasangiz',
    cta: 'Premium olish',
    href: '/auth/register?plan=premium',
    featured: false,
    features: [
      { label: 'Cheksiz testlar',         ok: true  },
      { label: 'Vocabulary (to\'liq)',    ok: true  },
      { label: 'Progress tracking',       ok: true  },
      { label: 'Barcha bo\'limlar',       ok: true  },
      { label: 'AI tavsiyalar',           ok: true  },
      { label: 'Mock exams',              ok: true  },
      { label: 'Cheksiz testlar',         ok: true  },
      { label: 'Shaxsiy study plan',      ok: true  },
      { label: 'Priority support',        ok: true  },
    ],
  },
]

const guarantees = [
  { icon: Shield,     label: 'Xavfsiz to\'lov',       desc: '256-bit SSL shifrlash' },
  { icon: Zap,        label: 'Darhol faollashadi',     desc: 'To\'lovdan so\'ng 1 daqiqada' },
  { icon: Headphones, label: '7/24 qo\'llab-quvvatlash', desc: 'Premium foydalanuvchilar uchun' },
]

// ─── Page ─────────────────────────────────────────────────────────────
export default function PricingPage() {
  return (
    <div className="flex flex-col">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pt-20 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.12),transparent)]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="info" className="mb-5 px-4 py-1.5 text-sm">
            💳 Istalgan vaqt bekor qilish mumkin
          </Badge>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
            O'zingizga mos
            <br />
            <span className="gradient-text">tarifni tanlang</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Bepuldan boshlang, natija ko'rganingizda Pro yoki Premiumga o'ting. Yashirin to'lovlar yo'q.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 -mt-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => {
              const Icon = plan.icon
              if (plan.featured) {
                /* ── Featured / Pro card ── */
                return (
                  <div
                    key={plan.id}
                    className="relative gradient-bg rounded-3xl p-8 text-white shadow-2xl shadow-blue-500/30 md:-mt-4 md:mb-4"
                  >
                    {/* Popular badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-white text-blue-600 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                        ⭐ {plan.badge}
                      </span>
                    </div>

                    {/* Icon + name */}
                    <div className="flex items-center gap-3 mb-6 mt-2">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-lg leading-none">{plan.name}</p>
                        <p className="text-blue-200 text-xs mt-0.5">{plan.desc}</p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold">{plan.priceLabel}</span>
                        <span className="text-blue-200 text-sm">{plan.period}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((f) => (
                        <li key={f.label} className="flex items-center gap-2.5 text-sm">
                          {f.ok
                            ? <div className="w-5 h-5 bg-white/25 rounded-full flex items-center justify-center flex-shrink-0">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            : <div className="w-5 h-5 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                                <X className="w-3 h-3 text-white/40" />
                              </div>
                          }
                          <span className={f.ok ? 'text-white' : 'text-white/40'}>{f.label}</span>
                        </li>
                      ))}
                    </ul>

                    <Link href={plan.href} className="block">
                      <button className="w-full py-3 rounded-xl font-semibold text-sm bg-white text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                        {plan.cta} <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                )
              }

              /* ── Free & Premium cards ── */
              const isPremium = plan.id === 'premium'
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl p-8 border transition-shadow hover:shadow-lg ${
                    isPremium
                      ? 'bg-slate-900 border-slate-700'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  {isPremium && plan.badge && (
                    <div className="absolute -top-3 left-6">
                      <span className="bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        👑 {plan.badge}
                      </span>
                    </div>
                  )}

                  {/* Icon + name */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isPremium ? 'bg-violet-500/20' : 'bg-blue-50'
                    }`}>
                      <Icon className={`w-5 h-5 ${isPremium ? 'text-violet-400' : 'text-blue-500'}`} />
                    </div>
                    <div>
                      <p className={`font-bold text-lg leading-none ${isPremium ? 'text-white' : 'text-slate-900'}`}>
                        {plan.name}
                      </p>
                      <p className={`text-xs mt-0.5 ${isPremium ? 'text-slate-400' : 'text-slate-500'}`}>
                        {plan.desc}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    {plan.price === null ? (
                      <div className="flex items-baseline gap-1">
                        <span className={`text-4xl font-bold ${isPremium ? 'text-white' : 'text-slate-900'}`}>
                          Bepul
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className={`text-4xl font-bold ${isPremium ? 'text-white' : 'text-slate-900'}`}>
                          {plan.priceLabel}
                        </span>
                        <span className={`text-sm ${isPremium ? 'text-slate-400' : 'text-slate-400'}`}>
                          {plan.period}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f.label} className="flex items-center gap-2.5 text-sm">
                        {f.ok
                          ? <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                              isPremium ? 'bg-violet-500/30' : 'bg-emerald-100'
                            }`}>
                              <Check className={`w-3 h-3 ${isPremium ? 'text-violet-400' : 'text-emerald-600'}`} />
                            </div>
                          : <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 bg-slate-100">
                              <X className="w-3 h-3 text-slate-300" />
                            </div>
                        }
                        <span className={
                          f.ok
                            ? (isPremium ? 'text-slate-200' : 'text-slate-700')
                            : (isPremium ? 'text-slate-600' : 'text-slate-400')
                        }>
                          {f.label}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href={plan.href} className="block">
                    <button className={`w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                      isPremium
                        ? 'gradient-bg text-white hover:opacity-90 shadow-lg shadow-blue-500/20'
                        : 'border-2 border-blue-500 text-blue-600 hover:bg-blue-50'
                    }`}>
                      {plan.cta} <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              )
            })}
          </div>

          {/* Free trial note */}
          <p className="text-center text-sm text-slate-400 mt-6">
            ✓ Kredit karta talab qilinmaydi &nbsp;·&nbsp; ✓ Istalgan vaqt bekor qilish mumkin &nbsp;·&nbsp; ✓ O'zbek so'mida to'lov
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Batafsil solishtirish
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-4 border-b border-slate-100">
              <div className="p-5" />
              {[
                { name: 'Free', color: 'text-slate-600' },
                { name: 'Pro', color: 'text-blue-600' },
                { name: 'Premium', color: 'text-violet-600' },
              ].map(({ name, color }) => (
                <div key={name} className="p-5 text-center border-l border-slate-100">
                  <p className={`font-bold text-base ${color}`}>{name}</p>
                </div>
              ))}
            </div>

            {/* Rows */}
            {[
              { feature: 'Testlar soni (oylik)',    free: '3 ta',     pro: '15 ta',   premium: 'Cheksiz' },
              { feature: 'Vocabulary',              free: 'Basic',    pro: 'To\'liq', premium: 'To\'liq' },
              { feature: 'Progress tracking',       free: true,       pro: true,      premium: true      },
              { feature: 'Barcha bo\'limlar',       free: false,      pro: true,      premium: true      },
              { feature: 'AI tavsiyalar',           free: false,      pro: true,      premium: true      },
              { feature: 'Mock exams',              free: false,      pro: true,      premium: true      },
              { feature: 'Shaxsiy study plan',      free: false,      pro: false,     premium: true      },
              { feature: 'Priority support',        free: false,      pro: false,     premium: true      },
            ].map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-4 ${i % 2 === 1 ? 'bg-slate-50/60' : ''}`}
              >
                <div className="p-4 text-sm font-medium text-slate-700 flex items-center">{row.feature}</div>
                {[row.free, row.pro, row.premium].map((val, j) => (
                  <div key={j} className="p-4 flex items-center justify-center border-l border-slate-100">
                    {typeof val === 'boolean' ? (
                      val
                        ? <Check className={`w-5 h-5 ${j === 1 ? 'text-blue-500' : j === 2 ? 'text-violet-500' : 'text-emerald-500'}`} />
                        : <X className="w-4 h-4 text-slate-300" />
                    ) : (
                      <span className={`text-sm font-semibold ${
                        j === 1 ? 'text-blue-600' : j === 2 ? 'text-violet-600' : 'text-slate-600'
                      }`}>{val}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {guarantees.map(({ icon: Icon, label, desc }) => (
              <div key={label}>
                <div className="inline-flex items-center justify-center w-12 h-12 gradient-bg rounded-xl mb-3">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-semibold text-slate-900 mb-1">{label}</p>
                <p className="text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="gradient-bg rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-3">Hali shubhalanavapsizmi?</h2>
            <p className="text-blue-100 mb-8 max-w-lg mx-auto">
              Bepul versiyadan boshlang. Kredit karta talab qilinmaydi. Natija ko'rsangiz — yanging.
            </p>
            <Button size="xl" variant="secondary" asChild>
              <Link href="/auth/register">
                Bepul boshlash <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  )
}
