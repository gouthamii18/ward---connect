import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    // Redirect to login page if not authenticated
    return <Navigate to="/" replace state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute