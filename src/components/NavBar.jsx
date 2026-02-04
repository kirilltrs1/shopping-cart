import React from 'react'
import { NavLink } from 'react-router-dom'
import './NavBar.css'

export default function NavBar() {
  return (
    <nav className="nav">
      <div className="nav-left">
        <NavLink to="/" className="brand">ShopDemo</NavLink>
      </div>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
      </div>
      <NavLink to="/cart" className="cart-link" aria-label="Cart">
        <svg className="cart-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
          <path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L21 8H7" />
        </svg>
      </NavLink>
    </nav>
  )
}
