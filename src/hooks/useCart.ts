import { useCartStore } from '../store/useCartStore'

export const useCart = () => {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart } = useCartStore()
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  return { cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }
}