import { useEffect, useState } from 'react'
import api from '../api'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [list, setList] = useState([])
  useEffect(() => { api.get('/products').then(r=>setList(r.data)) }, [])
  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Featured</h2>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {list.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </main>
  )
}
