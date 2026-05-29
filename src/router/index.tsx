import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'

const HomePage     = lazy(() => import('../pages/HomePage'))
const ProductPage  = lazy(() => import('../pages/ProductPage'))
const CartPage     = lazy(() => import('../pages/CartPage'))
const CheckoutPage = lazy(() => import('../pages/CheckoutPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

const Loader = () => (
  <div className="flex justify-center py-20">
    <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
  </div>
)

const wrap = (Component: React.ComponentType) => (
  <Suspense fallback={<Loader />}><Component /></Suspense>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true,         element: wrap(HomePage) },
      { path: 'product/:id', element: wrap(ProductPage) },
      { path: 'cart',        element: wrap(CartPage) },
      { path: 'checkout',    element: wrap(CheckoutPage) },
      { path: '*',           element: wrap(NotFoundPage) },
    ],
  },
])