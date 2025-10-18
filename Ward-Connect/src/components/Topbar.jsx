import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Topbar = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        height: '60px',
        backgroundColor: '#31363F',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '0 2rem',
        borderRadius: '12px',
        marginBottom: '2rem'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem'
      }}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            cursor: 'pointer'
          }}
          onClick={() => navigate('/profile')}
        >
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '20px',
            backgroundColor: '#76ABAE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#EEEEEE',
            fontSize: '1.2rem'
          }}>
            👤
          </div>
          <span style={{ color: '#EEEEEE' }}>Profile</span>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          style={{
            backgroundColor: '#76ABAE',
            color: '#EEEEEE',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Logout
        </motion.button>
      </div>
    </motion.div>
  )
}

export default Topbar