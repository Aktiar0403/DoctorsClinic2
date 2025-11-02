'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
export default function Navbar(){
  const [session,setSession]=useState(null)
  useEffect(()=>{ async function load(){ const { data } = await supabase.auth.getSession(); setSession(data?.session ?? null) } load(); const { data: sub } = supabase.auth.onAuthStateChange((_event,sess)=>setSession(sess)); return ()=>sub?.subscription?.unsubscribe?.() },[])
  async function signOut(){ await supabase.auth.signOut(); setSession(null); window.location.href='/' }
  return (<header className="bg-white shadow-sm"><div className="container mx-auto px-4 py-3 flex items-center justify-between"><Link href="/"><a className="font-semibold text-lg">DoctorClinics</a></Link><nav className="flex items-center gap-4"><Link href="/appointments/new"><a className="text-sm">Book</a></Link>{session? (<><Link href="/dashboard"><a className="text-sm">Dashboard</a></Link><button onClick={signOut} className="px-3 py-1 border rounded text-sm">Sign out</button></>): (<><Link href="/auth/login"><a className="text-sm">Login</a></Link><Link href="/auth/register"><a className="text-sm">Register</a></Link></>)}</nav></div></header>) }
