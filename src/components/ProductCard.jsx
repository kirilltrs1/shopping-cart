import React, { useState } from 'react'
import './ProductCard.css'

export default function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1)

  const change = (next) => {
    const n = Math.max(1, Number(next) || 0)
    setQty(n)
  }

  return (
    <div className="card">
      <img src={product.image} alt={product.title} className="card-image" />
      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <p className="card-price">${product.price}</p>
        <div className="quantity-row">
          <button onClick={() => change(qty - 1)}>-</button>
          <input aria-label={`quantity-${product.id}`} value={qty} onChange={(e) => change(e.target.value)} />
          <button onClick={() => change(qty + 1)}>+</button>
        </div>
        <button className="add-btn" onClick={() => onAdd(product, qty)}>Add To Cart</button>
      </div>
    </div>
  )
}
