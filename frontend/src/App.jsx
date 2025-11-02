import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import VendorDashboard from './pages/VendorDashboard'
import Login from './pages/Login'
import Nav from './components/Nav'

export default function App(){
  return (
    <div>
      <Nav />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/product/:id' element={<Product/>} />
        <Route path='/vendor' element={<VendorDashboard/>} />
        <Route path='/login' element={<Login/>} />
      </Routes>
    </div>
  )
}
