import Link from 'next/link'
import { BookOpen } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900 mb-3">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span>IELTS<span className="gradient-text">Pro</span></span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              Professional IELTS preparation platform to help you achieve your target band score.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Skills</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {['Reading', 'Listening', 'Writing', 'Speaking'].map(s => (
                <li key={s}><Link href={`/${s.toLowerCase()}`} className="hover:text-blue-600 transition-colors">{s}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Practice</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/practice" className="hover:text-blue-600 transition-colors">Mock Tests</Link></li>
              <li><Link href="/vocabulary" className="hover:text-blue-600 transition-colors">Vocabulary</Link></li>
              <li><Link href="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Account</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/auth/login" className="hover:text-blue-600 transition-colors">Sign in</Link></li>
              <li><Link href="/auth/register" className="hover:text-blue-600 transition-colors">Create account</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">© 2026 IELTSPro. All rights reserved.</p>
          <p className="text-sm text-slate-400">Built for IELTS success</p>
        </div>
      </div>
    </footer>
  )
}
