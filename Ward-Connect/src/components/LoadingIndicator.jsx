import React from 'react'
import { motion } from 'framer-motion'

const LoadingIndicator = () => {
  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#222831'
    }}>
      <motion.div
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '25px',
          backgroundColor: '#76ABAE'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [1, 0.5, 1]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
    </div>
  )
}

export default LoadingIndicator