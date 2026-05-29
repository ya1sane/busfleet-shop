import { useState, useEffect } from 'react'
import { fetchProducts, fetchCategories } from '../services/api'
import { useDebounce } from './useDebounce'
import type { Product } from '../types/product'

export const useProducts = (search: string, category: string) => {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {})
  }, [])

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    setError(null)
    fetchProducts({ search: debouncedSearch })
      .then((data) => {
        if (cancelled) return
        const filtered = category
          ? data.products.filter((p) => p.category === category)
          : data.products
        setProducts(filtered)
      })
      .catch((err) => { if (!cancelled) setError(err.message) })
      .finally(() => { if (!cancelled) setIsLoading(false) })
    return () => { cancelled = true }
  }, [debouncedSearch, category])

  return { products, categories, isLoading, error }
}