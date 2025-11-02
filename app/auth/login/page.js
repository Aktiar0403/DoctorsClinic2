'use client'
import { useState } from 'react'
import { supabase } from '../../../supabase/client'
import { useRouter } from 'next/navigation'
export default function LoginPage(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [msg,setMsg]=useState(''); const router=useRouter()
  async function handleSubmit(e){ e.preventDefault(); setMsg(''); const { error } = await supabase.auth.signInWithPassword({ email, password }); if(error) setMsg(error.message); else { setMsg('Signed in'); router.push('/dashboard') } }
  return (<div className="max-w-md mx-auto bg-white p-6 rounded shadow"><h2 className="text-xl font-semibold mb-4">Login</h2><form onSubmit={handleSubmit} className="space-y-3"><input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><button className="w-full bg-blue-600 text-white py-2 rounded">Sign in</button></form>{msg && <p className="mt-3 text-sm text-red-600">{msg}</p>}</div>)
}
