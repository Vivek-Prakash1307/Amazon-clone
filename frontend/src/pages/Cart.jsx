import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { items, updateItem, total, clear } = useCart()
  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <p>Cart is empty. <Link className="underline" to="/">Continue shopping</Link></p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map(it => (
              <div key={it.id} className="card flex items-center gap-4">
                <img src={it.product.imageUrl} className="h-24 w-24 object-cover rounded"/>
                <div className="flex-1">
                  <div className="font-semibold">{it.product.title}</div>
                  <div>₹{(it.product.price/100).toFixed(2)}</div>
                </div>
                <input type="number" min="0" className="w-16 border rounded px-2 py-1"
                  value={it.qty} onChange={e=>updateItem(it.id, Number(e.target.value))}/>
              </div>
            ))}
            <button className="px-3 py-2 rounded border" onClick={clear}>Clear cart</button>
          </div>
          <div className="card h-fit">
            <div className="flex justify-between">
              <span>Total</span>
              <span className="font-bold">₹{(total/100).toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn mt-3 block text-center">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </main>
  )
}
