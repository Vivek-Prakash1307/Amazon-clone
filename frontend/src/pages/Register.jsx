import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const nav = useNavigate()
  const { register, loading } = useAuth()
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('')

  const submit = async (e) => {
    e.preventDefault()
    const ok = await register(name,email,password)
    if (ok) nav('/')
  }

  return (
    <main className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">Create account</h1>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded px-3 py-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full border rounded px-3 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn w-full" disabled={loading}>{loading?'...':'Sign up'}</button>
      </form>
      <p className="text-sm mt-3">Already have an account? <Link to="/login" className="underline">Login</Link></p>
    </main>
  )
}
