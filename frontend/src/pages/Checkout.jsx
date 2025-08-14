import { useNavigate } from 'react-router-dom'
import api from '../api'
import { useCart } from '../context/CartContext'

export default function Checkout() {
  const nav = useNavigate()
  const { items } = useCart()

  const place = async () => {
    await api.post('/checkout')
    nav('/orders')
  }

  if (items.length === 0) return <main className="max-w-4xl mx-auto px-4 py-8">Cart empty.</main>

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <p className="text-gray-600 mt-2">Payment is mocked. Click the button to place the order.</p>
      <button className="btn mt-6" onClick={place}>Place Order</button>
    </main>
  )
}
