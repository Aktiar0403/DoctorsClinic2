'use client'
import { useState } from 'react'
export default function EditDoctorProfile(){ const [name,setName]=useState(''); return (<div className="max-w-2xl bg-white p-4 rounded shadow"><h2 className="text-lg font-semibold mb-3">Edit Profile</h2><form className="space-y-3"><input className="w-full border p-2 rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /><button className="px-4 py-2 bg-green-600 text-white rounded">Save</button></form></div>)} 
