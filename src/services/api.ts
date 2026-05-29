import type { Product, ProductsResponse, ProductQueryParams, OrderPayload, OrderResult } from '../types/product'

const BASE_URL = 'https://dummyjson.com'

export const fetchProducts = async (params?: ProductQueryParams): Promise<ProductsResponse> => {
  const query = new URLSearchParams({
    limit: String(params?.limit ?? 30),
    skip: String(params?.skip ?? 0),
  })
  const url = params?.search
    ? `${BASE_URL}/products/search?q=${params.search}&${query}`
    : `${BASE_URL}/products?${query}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export const fetchProductById = async (id: number): Promise<Product> => {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export const fetchCategories = async (): Promise<string[]> => {
  const res = await fetch(`${BASE_URL}/products/categories`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  return data.map((c: { slug: string }) => c.slug)
}

export const submitOrder = async (order: OrderPayload): Promise<OrderResult> => {
  const res = await fetch(`${BASE_URL}/carts/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}