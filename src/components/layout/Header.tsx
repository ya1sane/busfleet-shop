import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useSettingsStore } from '../../store/useSettingsStore'
import { Button } from '../ui/Button'

export const Header = () => {
  const { totalItems } = useCart()
  const { theme, toggleTheme } = useSettingsStore()
  const navigate = useNavigate()
  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-40 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">🚌 BusFleet Shop</Link>
        <nav className="flex items-center gap-3">
          <Link to="/" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 hidden sm:block">Каталог</Link>
          <button onClick={toggleTheme} className="text-lg px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <Button variant="secondary" onClick={() => navigate('/cart')} className="relative text-sm px-3 py-1.5">
            🛒 Кошик
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Button>
        </nav>
      </div>
    </header>
  )
}