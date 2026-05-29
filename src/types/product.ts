export interface Product {
  id: number
  title: string
  description: string
  price: number
  thumbnail: string
  images: string[]
  rating: number
  stock: number
  category: string
  brand?: string
  discountPercentage?: number
  reviews?: Review[]
}

export interface Review {
  rating: number
  comment: string
  reviewerName: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface ProductQueryParams {
  limit?: number
  skip?: number
  search?: string
}

export interface OrderPayload {
  userId: number
  products: { id: number; quantity: number }[]
  name: string
  email: string
  phone: string
  address: string
}

export interface OrderResult {
  id: number
  total: number
  discountedTotal: number
}