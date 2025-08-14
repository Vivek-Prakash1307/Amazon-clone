import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { items } = useCart()
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="text-2xl font-black tracking-tight">Amaze<span className="text-blue-600">Mart</span></Link>
        <nav className="ml-auto flex items-center gap-4">
          <Link to="/orders" className="hover:underline">Orders</Link>
          <Link to="/cart" className="relative hover:underline">
            Cart
            {count > 0 && <span className="ml-1 text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">{count}</span>}
          </Link>
          {user ? (
            <button className="btn" onClick={logout}>Logout</button>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="btn">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
