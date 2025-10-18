import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const SignupDriver = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    licenseNumber: '',
    vehicleInfo: '',
    contactInfo: '',
    availability: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle driver signup logic here
    console.log('Driver signup attempt:', formData)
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
          maxWidth: '500px'
        }}
      >
        <h1 style={{ 
          color: '#76ABAE',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Sign Up as Driver
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="text"
              placeholder="Driver License Number"
              value={formData.licenseNumber}
              onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="text"
              placeholder="Vehicle Information"
              value={formData.vehicleInfo}
              onChange={(e) => setFormData({ ...formData, vehicleInfo: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="tel"
              placeholder="Contact Number"
              value={formData.contactInfo}
              onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <select
              value={formData.availability}
              onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#222831',
                border: '2px solid transparent',
                borderRadius: '8px',
                color: '#EEEEEE',
                transition: 'all 0.3s ease'
              }}
            >
              <option value="">Select Availability</option>
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="weekends">Weekends Only</option>
              <option value="flexible">Flexible Hours</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: '#76ABAE',
              color: '#EEEEEE',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              marginBottom: '1rem'
            }}
            type="submit"
          >
            Sign Up as Driver
          </motion.button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#EEEEEE', marginBottom: '1rem' }}>
            Already have an account?{' '}
            <motion.span
              whileHover={{ color: '#76ABAE' }}
              style={{ 
                color: '#76ABAE',
                cursor: 'pointer',
                display: 'inline-block'
              }}
              onClick={() => navigate('/login/driver')}
            >
              Login
            </motion.span>
          </p>
          <motion.span
            whileHover={{ color: '#76ABAE' }}
            style={{ 
              color: '#EEEEEE',
              cursor: 'pointer',
              display: 'inline-block'
            }}
            onClick={() => navigate('/')}
          >
            Back to login choice
          </motion.span>
        </div>
      </motion.div>
    </div>
  )
}

export default SignupDriver