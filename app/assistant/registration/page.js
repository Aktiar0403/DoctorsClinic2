'use client'
import { useState } from 'react'
import { supabase } from '../../../supabase/client'
import { addDaysISO } from '../../../utils/date'
export default function AssistantRegistration(){
  const [phone,setPhone]=useState(''); const [name,setName]=useState(''); const [msg,setMsg]=useState('')
  async function collect(e){ e.preventDefault(); setMsg(''); const { data: patient, error: pErr } = await supabase.from('patients').insert({ name, phone }).select().single(); if(pErr){ setMsg(pErr.message); return } const validUntil = addDaysISO(30); const { error: rErr } = await supabase.from('patient_registrations').insert({ patient_id: patient.id, assistant_id: null, amount: 30, valid_until: validUntil }); if(rErr) setMsg(rErr.message); else setMsg('Collected ₹30 and registration is valid for 30 days') }
  return (<div className="max-w-md bg-white p-4 rounded shadow"><h3 className="font-semibold mb-3">Register Patient (₹30)</h3><form onSubmit={collect} className="space-y-3"><input className="w-full border p-2 rounded" placeholder="Patient name" value={name} onChange={e=>setName(e.target.value)} /><input className="w-full border p-2 rounded" placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} /><button className="px-4 py-2 bg-blue-600 text-white rounded">Collect ₹30</button></form>{msg && <p className="mt-2 text-sm">{msg}</p>}</div>)
}
