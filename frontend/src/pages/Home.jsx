import React, {useEffect, useState} from 'react'
import api from '../api/api'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const [products, setProducts] = useState([])
  useEffect(()=>{
    api.get('/products').then(r=>setProducts(r.data)).catch(console.error)
  },[])
  return (
    <div className="container">
      <h1>Halalify — Marketplace</h1>
      <div className="grid">
        {products.map(p=> <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
