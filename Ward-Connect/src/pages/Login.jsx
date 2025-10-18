import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/api'
import Button from '../components/Button'

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const response = await api.login(credentials)
      // Handle successful login
      navigate('/dashboard')
    } catch (error) {
      // Handle login error
      console.error('Login failed:', error)
    }
  }

  return (
    <div className="login-page">
      <form onSubmit={handleLogin}>
        <h1>Login</h1>
        {/* Form fields */}
      </form>
    </div>
  )
}

export default Login