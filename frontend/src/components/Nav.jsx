import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav(){
  return (
    <nav className="nav">
      <Link to="/">Halalify</Link>
      <div>
        <Link to="/vendor">Vendor</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}
