import { useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { Button } from '../ui/Button'

export const CartSummary = () => {
  const { totalItems, totalPrice } = useCart()
  const navigate = useNavigate()
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col gap-4">
      <h2 className="text-lg font-bold dark:text-white">Підсумок</h2>
      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>Товарів</span><span>{totalItems} шт.</span>
      </div>
      <div className="flex justify-between font-bold text-lg dark:text-white border-t pt-3">
        <span>Разом</span><span className="text-blue-600">${totalPrice.toFixed(2)}</span>
      </div>
      <Button onClick={() => navigate('/checkout')} className="w-full">Оформити замовлення</Button>
    </div>
  )
}