import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCart } from '../hooks/useCart'
import { submitOrder } from '../services/api'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'

const schema = z.object({
  name: z.string().min(2, "Ім'я не менше 2 символів"),
  email: z.string().email('Некоректний email'),
  phone: z.string().regex(/^\+?[0-9]{10,13}$/, 'Некоректний телефон'),
  address: z.string().min(10, 'Адреса не менше 10 символів'),
})
type CheckoutForm = z.infer<typeof schema>

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [orderId, setOrderId] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors, isValid } } = useForm<CheckoutForm>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  })

  const onSubmit = async (data: CheckoutForm) => {
    setIsSubmitting(true)
    try {
      const result = await submitOrder({
        userId: 1,
        products: cart.map((i) => ({ id: i.id, quantity: i.quantity })),
        ...data,
      })
      setOrderId(result.id)
    } catch {
      alert('Помилка при оформленні. Спробуйте ще раз.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold dark:text-white mb-6">Оформлення замовлення</h1>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Товарів: {cart.length} позиції</p>
        <p className="text-xl font-bold text-blue-600">Разом: ${totalPrice.toFixed(2)}</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col gap-4">
        <Input label="Ім'я" placeholder="Анастасія" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" placeholder="email@example.com" {...register('email')} error={errors.email?.message} />
        <Input label="Телефон" placeholder="+380XXXXXXXXX" {...register('phone')} error={errors.phone?.message} />
        <Input label="Адреса доставки" placeholder="м. Одеса, вул. Приморська, 1" {...register('address')} error={errors.address?.message} />
        <Button type="submit" disabled={!isValid} loading={isSubmitting} className="w-full mt-2">
          Оформити замовлення
        </Button>
      </form>

      <Modal isOpen={orderId !== null} onClose={() => {}}>
        <div className="text-center">
          <p className="text-4xl mb-3">✅</p>
          <h2 className="text-xl font-bold dark:text-white mb-2">Замовлення оформлено!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Номер замовлення: <strong>#{orderId}</strong></p>
          <Button onClick={() => { clearCart(); navigate('/') }} className="w-full">На головну</Button>
        </div>
      </Modal>
    </div>
  )
}