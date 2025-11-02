'use client'
import { useState } from 'react'
export default function NewAppointment(){ const [start,setStart]=useState(''); return (<div className="max-w-lg bg-white p-4 rounded shadow"><h3 className="font-semibold mb-3">Book Appointment</h3><form className="space-y-3"><input type="datetime-local" className="w-full border p-2 rounded" value={start} onChange={e=>setStart(e.target.value)} /><button className="px-4 py-2 bg-green-600 text-white rounded">Book</button></form></div>)}
