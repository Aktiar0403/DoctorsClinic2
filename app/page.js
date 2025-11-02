'use client'
import Link from 'next/link'
export default function HomePage(){
  return (
    <main className="flex flex-col items-center justify-center h-[70vh] gap-6">
      <h1 className="text-4xl font-bold">DoctorClinics</h1>
      <div className="flex gap-3">
        <Link href="/auth/login"><a className="px-4 py-2 bg-blue-600 text-white rounded">Login</a></Link>
        <Link href="/auth/register"><a className="px-4 py-2 border rounded">Register</a></Link>
      </div>
    </main>
  )
}
