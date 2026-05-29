import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="text-center py-20">
      <p className="text-8xl font-bold text-gray-200 dark:text-gray-700">404</p>
      <p className="text-2xl font-bold dark:text-white mt-4 mb-2">Сторінку не знайдено</p>
      <p className="text-gray-500 mb-6">Можливо, вона була переміщена або не існує</p>
      <Button onClick={() => navigate('/')}>На головну</Button>
    </div>
  )
}