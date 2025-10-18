import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'

const LoginDriver = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({ username: '', password: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // For now, log in as driver; in a real app validate
    login({ username: formData.username, driverName: formData.username }, 'driver')
    navigate('/myauto')
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#222831',
      padding: '1rem'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: '#31363F',
          padding: '2rem',
          borderRadius: '12px',
          width: '100%',
          maxWidth: '400px'
        }}
      >
        <h1 style={{ color: '#76ABAE', marginBottom: '2rem', textAlign: 'center' }}>Driver Login</h1>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', backgroundColor: '#222831', border: '2px solid transparent', borderRadius: '8px', color: '#EEEEEE' }}
            />
          </div>
          <div style={{ marginBottom: '2rem' }}>
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', backgroundColor: '#222831', border: '2px solid transparent', borderRadius: '8px', color: '#EEEEEE' }}
            />
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="button" type="submit" style={{ width: '100%' }}>Login as Driver</motion.button>
        </form>
      </motion.div>
    </div>
  )
}

export default LoginDriver
