# BusFleet Shop

Онлайн-маркетплейс (SPA) — фінальний проєкт з курсу «Веб-технології та веб-дизайн».

## Демо

Посилання додати після деплою на Vercel

## Технології

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Zustand (глобальний стан)
- React Hook Form + Zod (валідація)
- DummyJSON API

## Запуск локально

    git clone https://github.com/ya1sane/busfleet-shop.git
    cd busfleet-shop
    npm install
    npm run dev

Відкрий http://localhost:5173

## Структура проєкту

    src/
    components/
        ui/          Button, Input, Modal, Badge, Card
        layout/      Header, Layout
        product/     ProductCard, ProductFilters
        cart/        CartItem, CartSummary
    pages/           Home, Product, Cart, Checkout, NotFound
    hooks/           useProducts, useCart, useDebounce
    store/           useCartStore, useSettingsStore
    services/        api.ts
    types/           TypeScript інтерфейси
    router/          маршрути

## Функціонал

- Каталог товарів через DummyJSON API
- Пошук з debounce
- Фільтрація за категорією та сортування
- Сторінка товару з галереєю та відгуками
- Кошик з persist у localStorage
- Оформлення замовлення з валідацією форми
- Dark mode
- Lazy loading сторінок
- 404 сторінка
- Адаптивний дизайн