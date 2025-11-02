import { supabase } from '../supabase/client'
export async function getUserProfile(){
  const { data: { session } } = await supabase.auth.getSession()
  if(!session) return null
  const { data } = await supabase.from('profiles').select('*').eq('id', session.user.id).single()
  return data
}
