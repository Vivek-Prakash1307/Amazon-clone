import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ p }) {
  const { addToCart } = useCart()
  return (
    <div className="card flex flex-col">
      <img src={p.imageUrl} alt={p.title} className="h-48 w-full object-cover rounded" />
      <div className="mt-3 flex-1">
        <h3 className="font-semibold line-clamp-2">{p.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{p.description}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-lg font-bold">₹{(p.price/100).toFixed(2)}</span>
        <div className="flex gap-2">
          <Link to={`/product/${p.id}`} className="px-3 py-2 rounded border">Details</Link>
          <button className="btn" onClick={()=>addToCart(p.id,1)}>Add</button>
        </div>
      </div>
    </div>
  )
}
