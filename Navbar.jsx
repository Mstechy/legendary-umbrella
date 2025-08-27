'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('bg_cart') || '[]')
    setCount(cart.reduce((s, i) => s + i.qty, 0))

    window.addEventListener('storage', () => {
      const c = JSON.parse(localStorage.getItem('bg_cart') || '[]')
      setCount(c.reduce((s, i) => s + i.qty, 0))
    })
  }, [])

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link href="/" className="font-extrabold text-xl">
          BeautyGlow
        </Link>

        <nav className="hidden md:flex gap-4 ml-6">
          <Link href="/shop">Shop</Link>
          <Link href="/shop?cat=electronics">Electronics</Link>
          <Link href="/shop?cat=beauty">Beauty</Link>
          <Link href="/shop?cat=fashion">Fashion</Link>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <input
            id="navSearch"
            placeholder="Search products..."
            className="hidden md:block rounded-l px-3 py-2 text-black"
          />
          <Link
            href="/cart"
            className="bg-white text-black px-3 py-2 rounded"
          >
            Cart <span className="ml-2 font-bold">{count}</span>
          </Link>
          <Link href="/admin" className="ml-2">
            Admin
          </Link>
        </div>
      </div>
    </header>
  )
}