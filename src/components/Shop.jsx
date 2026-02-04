import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        if (mounted) setProducts(data)
      })
      .catch(() => {})
      .finally(() => mounted && setLoading(false))
    return () => (mounted = false)
  }, [])

  if (loading) return <p style={{ padding: 20 }}>Loading products…</p>

  return (
    <main style={{ padding: 20 }}>
      <h1>Shop</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {products.map((p) => (
          <ProductCard key={p.id} pr oduct={p} onAdd={() => alert(`Added ${p.title} to cart`)} />
        ))}
      </div>
    </main>
  )
}
