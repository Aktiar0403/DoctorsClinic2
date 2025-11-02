'use client'
import { useState } from 'react'
import { supabase } from '../../../supabase/client'
import { useRouter } from 'next/navigation'
export default function RegisterPage(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [fullName,setFullName]=useState(''); const [role,setRole]=useState('patient'); const [msg,setMsg]=useState(''); const router=useRouter()
  async function handleSubmit(e){ e.preventDefault(); setMsg(''); const { data, error } = await supabase.auth.signUp({ email, password }); if (error) setMsg(error.message); else { const userId = data.user?.id; if (userId) { await supabase.from('profiles').upsert({ id: userId, full_name: fullName, email, role }) } setMsg('Registered'); router.push('/auth/login') } }
  return (<div className="max-w-md mx-auto bg-white p-6 rounded shadow"><h2 className="text-xl font-semibold mb-4">Create account</h2><form onSubmit={handleSubmit} className="space-y-3"><input className="w-full border p-2 rounded" placeholder="Full name" value={fullName} onChange={(e)=>setFullName(e.target.value)} /><input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} /><select className="w-full border p-2 rounded" value={role} onChange={(e)=>setRole(e.target.value)}><option value="patient">Patient</option><option value="assistant">Assistant</option><option value="doctor">Doctor</option></select><button className="w-full bg-green-600 text-white py-2 rounded">Register</button></form>{msg && <p className="mt-3 text-sm text-gray-700">{msg}</p>}</div>)
}
