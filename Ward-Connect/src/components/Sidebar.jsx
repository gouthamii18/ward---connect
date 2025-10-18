import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [hoveredItem, setHoveredItem] = useState(null)

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/surveys', label: 'Surveys', icon: '📝' },
    { path: '/database', label: 'Family Database', icon: '👥' },
    { path: '/chat', label: 'Chat', icon: '💬' },
    { path: '/media', label: 'Media Archive', icon: '🗄️' },
    { path: '/announcements', label: 'Announcements', icon: '📢' },
    { path: '/myauto', label: 'MyAuto', icon: '🚕' },
    { path: '/offline-info', label: 'Offline Info', icon: '📱' },
    { path: '/folders', label: 'File Folders', icon: '📁' }
  ]

  const containerVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  }

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        width: '240px',
        backgroundColor: '#31363F',
        padding: '2rem 1rem',
        color: '#EEEEEE',
        overflowY: 'auto'
      }}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '2rem', textAlign: 'center' }}
      >
        <h2 style={{ 
          color: '#76ABAE',
          background: 'linear-gradient(45deg, #76ABAE, #9DC4C7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Ward Connect
        </h2>
      </motion.div>

      <nav>
        {menuItems.map((item, index) => (
          <motion.div
            key={item.path}
            variants={itemVariants}
            whileHover={{ 
              x: 10,
              transition: { duration: 0.2 }
            }}
            onClick={() => navigate(item.path)}
            onHoverStart={() => setHoveredItem(item.path)}
            onHoverEnd={() => setHoveredItem(null)}
            style={{
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor: location.pathname === item.path ? '#76ABAE' : 'transparent',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <motion.div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                position: 'relative',
                zIndex: 2
              }}
            >
              <motion.span
                animate={{
                  scale: hoveredItem === item.path ? 1.2 : 1
                }}
                transition={{ duration: 0.2 }}
              >
                {item.icon}
              </motion.span>
              <span>{item.label}</span>
            </motion.div>

            {/* Hover effect background */}
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: '#76ABAE',
                zIndex: 1
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: hoveredItem === item.path ? 1 : 0,
                opacity: hoveredItem === item.path ? 0.2 : 0
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        ))}
      </nav>

      {/* Bottom decoration */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '1rem',
          right: '1rem',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #76ABAE, transparent)'
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </motion.div>
  )
}

export default Sidebar