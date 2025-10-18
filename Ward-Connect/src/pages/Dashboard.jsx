import React from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { userType } = useAuth()
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        padding: '2rem',
        backgroundColor: '#31363F',
        borderRadius: '12px',
        color: '#EEEEEE'
      }}
    >
      <h1 style={{ color: '#76ABAE', marginBottom: '2rem' }}>Dashboard</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {/* Sample dashboard cards */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{
            backgroundColor: '#222831',
            padding: '1.5rem',
            borderRadius: '8px',
          }}
        >
          <h3 style={{ color: '#76ABAE', marginBottom: '1rem' }}>Recent Activities</h3>
          <p>No recent activities</p>
        </motion.div>
        {userType === 'admin' && (
          <motion.div
            whileHover={{ scale: 1.02 }}
            style={{
              backgroundColor: '#222831',
              padding: '1.5rem',
              borderRadius: '8px',
            }}
          >
            <h3 style={{ color: '#76ABAE', marginBottom: '1rem' }}>Admin Panel</h3>
            <p style={{ color: '#EEEEEE' }}>Create surveys, remove announcements/media, and manage database entries from the respective tabs.</p>
          </motion.div>
        )}

        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{
            backgroundColor: '#222831',
            padding: '1.5rem',
            borderRadius: '8px',
          }}
        >
          <h3 style={{ color: '#76ABAE', marginBottom: '1rem' }}>Upcoming Events</h3>
          <p>No upcoming events</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{
            backgroundColor: '#222831',
            padding: '1.5rem',
            borderRadius: '8px',
          }}
        >
          <h3 style={{ color: '#76ABAE', marginBottom: '1rem' }}>Quick Stats</h3>
          <p>Loading statistics...</p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Dashboard