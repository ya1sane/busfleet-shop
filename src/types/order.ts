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