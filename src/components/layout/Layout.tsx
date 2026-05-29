import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { useSettingsStore } from '../../store/useSettingsStore'
import { useEffect } from 'react'

export const Layout = () => {
  const { theme } = useSettingsStore()
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}