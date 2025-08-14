import { useEffect, useState } from 'react'
import api from '../api'

export default function Orders() {
  const [orders, setOrders] = useState([])
  useEffect(()=>{ api.get('/orders').then(r=>setOrders(r.data)) },[])
  return (
    <main className="max-w-4xl mx-auto px-4 py-8 space-y-4">
      <h1 className="text-2xl font-bold">Your Orders</h1>
      {orders.map(o=>(
        <div key={o.id} className="card">
          <div className="flex justify-between">
            <div className="font-semibold">Order #{o.id}</div>
            <div className="text-sm">{o.status}</div>
          </div>
          <div className="mt-2 text-sm text-gray-600">Total: ₹{(o.total/100).toFixed(2)}</div>
          <ul className="mt-3 space-y-2">
            {o.items.map(it=>(
              <li key={it.id} className="flex justify-between text-sm">
                <span>{it.title} × {it.qty}</span>
                <span>₹{(it.price/100).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {orders.length===0 && <p>No orders yet.</p>}
    </main>
  )
}
