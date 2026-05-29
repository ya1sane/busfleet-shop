import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchProductById } from '../services/api'
import { useCart } from '../hooks/useCart'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import type { Product } from '../types/product'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    if (!id) return
    setIsLoading(true)
    fetchProductById(Number(id))
      .then((p) => { setProduct(p); setActiveImg(0) })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false))
  }, [id])

  if (isLoading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>
  if (error || !product) return (
    <div className="text-center py-20">
      <p className="text-red-500 mb-4">{error ?? 'Товар не знайдено'}</p>
      <Button onClick={() => navigate('/')}>На головну</Button>
    </div>
  )

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="flex flex-col gap-3">
        <img src={product.images?.[activeImg] ?? product.thumbnail} alt={product.title}
          className="w-full h-80 object-cover rounded-2xl shadow-md" />
        {product.images?.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((img, i) => (
              <img key={i} src={img} alt="" onClick={() => setActiveImg(i)}
                className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 transition-colors ${i === activeImg ? 'border-blue-600' : 'border-transparent'}`} />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4">
        <Badge>{product.category}</Badge>
        <h1 className="text-2xl font-bold dark:text-white">{product.title}</h1>
        {product.brand && <p className="text-gray-500 dark:text-gray-400 text-sm">Бренд: {product.brand}</p>}
        <div className="flex items-center gap-2 text-yellow-500">
          {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
          <span className="text-gray-400 text-sm">{product.rating.toFixed(1)}</span>
          {product.reviews && <span className="text-gray-400 text-sm">({product.reviews.length} відгуків)</span>}
        </div>
        <p className="text-3xl font-bold text-blue-600">${product.price}</p>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{product.description}</p>
        <p className="text-sm text-gray-500">На складі: {product.stock} шт.</p>
        <div className="flex gap-3 mt-2">
          <Button onClick={() => addToCart(product)} className="flex-1">До кошика</Button>
          <Button variant="secondary" onClick={() => navigate('/')}>← Назад</Button>
        </div>
        {product.reviews && product.reviews.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold dark:text-white mb-3">Відгуки</h3>
            <div className="flex flex-col gap-3">
              {product.reviews.map((r, i) => (
                <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium dark:text-white">{r.reviewerName}</span>
                    <span className="text-yellow-500">{'★'.repeat(r.rating)}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}