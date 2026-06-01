import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { createClient } from '@/lib/supabase/server'

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let profile = null
  if (user) {
    const { data } = await supabase.from('profiles').select('full_name').eq('id', user.id).single()
    profile = data
  }

  const navUser = user ? { email: user.email, full_name: profile?.full_name } : null

  return (
    <div className="min-h-full flex flex-col bg-white">
      <Navbar user={navUser} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
