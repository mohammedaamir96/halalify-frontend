import React, {useState} from 'react'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const nav = useNavigate()
  const submit = async e=>{
    e.preventDefault()
    const res = await api.post('/auth/login',{email,password})
    localStorage.setItem('token', res.data.token)
    nav('/')
  }
  return (
    <form onSubmit={submit} className="auth-form">
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
      <button type="submit">Login</button>
    </form>
  )
}
