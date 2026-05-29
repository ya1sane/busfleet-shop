import { useCart } from '../../hooks/useCart'
import { Button } from '../ui/Button'
import type { CartItem as CartItemType } from '../../store/useCartStore'

export const CartItem = ({ item }: { item: CartItemType }) => {
  const { removeFromCart, updateQuantity } = useCart()
  return (
    <div className="flex gap-4 items-center bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
      <img src={item.thumbnail} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 dark:text-white text-sm line-clamp-2">{item.title}</p>
        <p className="text-blue-600 font-bold">${item.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 font-bold">−</button>
        <span className="w-6 text-center font-medium">{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 font-bold">+</button>
      </div>
      <Button variant="danger" onClick={() => removeFromCart(item.id)} className="text-sm px-3 py-1.5">✕</Button>
    </div>
  )
}