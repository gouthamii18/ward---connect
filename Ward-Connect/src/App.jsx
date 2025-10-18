import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import LoadingIndicator from './components/LoadingIndicator'
import LoginChoice from './pages/LoginChoice'
import LoginUser from './pages/LoginUser'
import LoginAdmin from './pages/LoginAdmin'
import LoginDriver from './pages/LoginDriver'
import SignupUser from './pages/SignupUser'
import SignupDriver from './pages/SignupDriver'
import Dashboard from './pages/Dashboard'
import Surveys from './pages/Surveys'
import Database from './pages/Database'
import Chat from './pages/Chat'
import MediaArchive from './pages/MediaArchive'
import Announcements from './pages/Announcements'
import MyAuto from './pages/MyAuto'
import OfflineInfo from './pages/OfflineInfo'
import Profile from './pages/Profile'
import Folders from './pages/Folders'
import Layout from './components/Layout'
import './styles/main.css'

// Wrap each route component with motion
const PageWrapper = ({ children }) => {
  const variants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.95
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.95
    }
  }

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30
      }}
    >
      {children}
    </motion.div>
  )
}

// App Routes component with AnimatePresence
const AppRoutes = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public routes */}
        <Route path="/" element={<PageWrapper><LoginChoice /></PageWrapper>} />
  <Route path="/login/user" element={<PageWrapper><LoginUser /></PageWrapper>} />
  <Route path="/login/admin" element={<PageWrapper><LoginAdmin /></PageWrapper>} />
  <Route path="/login/driver" element={<PageWrapper><LoginDriver /></PageWrapper>} />
        <Route path="/signup/user" element={<PageWrapper><SignupUser /></PageWrapper>} />
        <Route path="/signup/driver" element={<PageWrapper><SignupDriver /></PageWrapper>} />
        
        {/* Protected routes with Layout */}
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="/surveys" element={<PageWrapper><Surveys /></PageWrapper>} />
          <Route path="/database" element={<PageWrapper><Database /></PageWrapper>} />
          <Route path="/chat" element={<PageWrapper><Chat /></PageWrapper>} />
          <Route path="/media" element={<PageWrapper><MediaArchive /></PageWrapper>} />
          <Route path="/announcements" element={<PageWrapper><Announcements /></PageWrapper>} />
          <Route path="/myauto" element={<PageWrapper><MyAuto /></PageWrapper>} />
          <Route path="/offline-info" element={<PageWrapper><OfflineInfo /></PageWrapper>} />
          <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          <Route path="/folders" element={<PageWrapper><Folders /></PageWrapper>} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Suspense fallback={<LoadingIndicator />}>
          <AppRoutes />
        </Suspense>
      </AuthProvider>
    </Router>
  )
}

export default App