import { useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import type { Product } from '../../types/product'

export const ProductCard = ({ product }: { product: Product }) => {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden flex flex-col group">
      <div className="relative overflow-hidden h-48 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
        <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 bg-white text-gray-800 text-sm font-medium px-3 py-1 rounded-full transition-opacity duration-300">Детальніше</span>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <Badge>{product.category}</Badge>
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 cursor-pointer hover:text-blue-600"
          onClick={() => navigate(`/product/${product.id}`)}>
          {product.title}
        </h3>
        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
          <span className="text-gray-400 text-xs ml-1">{product.rating.toFixed(1)}</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-blue-600">${product.price}</span>
          <Button onClick={() => addToCart(product)} className="text-sm px-3 py-1.5">До кошика</Button>
        </div>
      </div>
    </div>
  )
}