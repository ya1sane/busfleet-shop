import { Input } from '../ui/Input'

interface Props {
  search: string
  setSearch: (v: string) => void
  category: string
  setCategory: (v: string) => void
  categories: string[]
  sort: string
  setSort: (v: string) => void
}

export const ProductFilters = ({ search, setSearch, category, setCategory, categories, sort, setSort }: Props) => (
  <div className="flex flex-col sm:flex-row gap-3 mb-6">
    <Input placeholder="Пошук товарів..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1" />
    <select value={category} onChange={(e) => setCategory(e.target.value)}
      className="border border-gray-300 rounded-lg px-3 py-2 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white outline-none focus:border-blue-500">
      <option value="">Всі категорії</option>
      {categories.map((c) => <option key={c} value={c}>{c}</option>)}
    </select>
    <select value={sort} onChange={(e) => setSort(e.target.value)}
      className="border border-gray-300 rounded-lg px-3 py-2 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white outline-none focus:border-blue-500">
      <option value="">Сортування</option>
      <option value="price-asc">Ціна ↑</option>
      <option value="price-desc">Ціна ↓</option>
      <option value="rating">Рейтинг</option>
    </select>
  </div>
)