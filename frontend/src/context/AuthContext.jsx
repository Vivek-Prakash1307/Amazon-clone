import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      setUser(data.user)
      return true
    } finally { setLoading(false) }
  }

  const register = async (name, email, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', { name, email, password })
      localStorage.setItem('token', data.token)
      setUser(data.user)
      return true
    } finally { setLoading(false) }
  }

  const logout = () => { localStorage.removeItem('token'); setUser(null) }

  useEffect(() => {
    // naive check: no profile endpoint, keep token only
    if (!localStorage.getItem('token')) setUser(null)
  }, [])

  return (
    <AuthCtx.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthCtx.Provider>
  )
}
