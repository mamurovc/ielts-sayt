import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AppShell } from '@/components/layout/app-shell'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, is_admin')
    .eq('id', user.id)
    .single()

  await supabase
    .from('user_activity')
    .upsert(
      { user_id: user.id, activity_date: new Date().toISOString().slice(0, 10) },
      { onConflict: 'user_id,activity_date', ignoreDuplicates: true }
    )

  const sidebarUser = {
    email: user.email,
    full_name: profile?.full_name,
    is_admin: profile?.is_admin ?? false,
  }

  return <AppShell user={sidebarUser}>{children}</AppShell>
}
