import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { CartItem } from '../components/cart/CartItem'
import { CartSummary } from '../components/cart/CartSummary'
import { Button } from '../components/ui/Button'

export default function CartPage() {
  const { cart } = useCart()
  const navigate = useNavigate()
  if (cart.length === 0) return (
    <div className="text-center py-20">
      <p className="text-5xl mb-4">🛒</p>
      <p className="text-xl font-semibold dark:text-white mb-2">Кошик порожній</p>
      <p className="text-gray-500 mb-6">Додайте товари з каталогу</p>
      <Button onClick={() => navigate('/')}>До каталогу</Button>
    </div>
  )
  return (
    <div>
      <h1 className="text-2xl font-bold dark:text-white mb-6">Кошик</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-3">
          {cart.map((item) => <CartItem key={item.id} item={item} />)}
        </div>
        <CartSummary />
      </div>
    </div>
  )
}