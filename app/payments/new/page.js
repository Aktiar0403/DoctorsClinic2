'use client'
import { useState } from 'react'
export default function NewPayment(){ const [amount,setAmount]=useState(''); return (<div className="max-w-md bg-white p-4 rounded shadow"><h3 className="font-semibold">Record Payment</h3><form className="space-y-3"><input className="w-full border p-2 rounded" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} /><button className="px-4 py-2 bg-blue-600 text-white rounded">Record</button></form></div>)}
