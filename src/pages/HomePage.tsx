import { useState, useMemo } from 'react'
import { useProducts } from '../hooks/useProducts'
import { ProductCard } from '../components/product/ProductCard'
import { ProductFilters } from '../components/product/ProductFilters'
import { Button } from '../components/ui/Button'

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')
  const { products, categories, isLoading, error } = useProducts(search, category)

  const sorted = useMemo(() => {
    const arr = [...products]
    if (sort === 'price-asc') arr.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') arr.sort((a, b) => b.price - a.price)
    if (sort === 'rating') arr.sort((a, b) => b.rating - a.rating)
    return arr
  }, [products, sort])

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Каталог товарів</h1>
      <ProductFilters
        search={search} setSearch={setSearch}
        category={category} setCategory={setCategory}
        categories={categories}
        sort={sort} setSort={setSort}
      />
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-2xl h-72 animate-pulse" />
          ))}
        </div>
      )}
      {error && (
        <div className="text-center py-12">
          <p className="text-red-500 mb-4">Помилка: {error}</p>
          <Button onClick={() => window.location.reload()}>Спробувати знову</Button>
        </div>
      )}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {sorted.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
      {!isLoading && !error && sorted.length === 0 && (
        <p className="text-center text-gray-500 py-12">Товарів не знайдено</p>
      )}
    </div>
  )
}