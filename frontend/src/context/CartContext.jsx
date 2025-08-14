import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api'
import { useAuth } from './AuthContext'

const CartCtx = createContext(null)
export const useCart = () => useContext(CartCtx)

export default function CartProvider({ children }) {
  const { user } = useAuth()
  const [items, setItems] = useState([])

  const fetchCart = async () => {
    if (!user) { setItems([]); return }
    const { data } = await api.get('/cart')
    setItems(data)
  }

  const addToCart = async (productId, qty=1) => {
    await api.post('/cart', { productID: productId, qty })
    await fetchCart()
  }

  const updateItem = async (id, qty) => {
    await api.put(`/cart/${id}`, { qty })
    await fetchCart()
  }

  const clear = async () => { await api.delete('/cart'); await fetchCart() }

  useEffect(() => { fetchCart() }, [user])

  const total = items.reduce((s, it) => s + it.qty * it.product.price, 0)

  return (
    <CartCtx.Provider value={{ items, addToCart, updateItem, clear, total }}>
      {children}
    </CartCtx.Provider>
  )
}
