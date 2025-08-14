import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'
import { useCart } from '../context/CartContext'

export default function Product() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const { addToCart } = useCart()
  useEffect(() => { api.get(`/products/${id}`).then(r=>setP(r.data)) }, [id])
  if (!p) return null
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6">
      <img src={p.imageUrl} alt="" className="w-full rounded shadow"/>
      <div>
        <h1 className="text-3xl font-bold">{p.title}</h1>
        <div className="text-xl mt-2 font-semibold">₹{(p.price/100).toFixed(2)}</div>
        <p className="text-gray-600 mt-3">{p.description}</p>
        <button className="btn mt-6" onClick={()=>addToCart(p.id,1)}>Add to Cart</button>
      </div>
    </main>
  )
}
