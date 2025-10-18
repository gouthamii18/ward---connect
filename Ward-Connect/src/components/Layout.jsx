import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

const Layout = () => {
  return (
    <div className="layout" style={{ backgroundColor: '#222831', minHeight: '100vh' }}>
      <Sidebar />
      <div className="main-content" style={{ marginLeft: '240px' }}>
        <Topbar />
        <main style={{ padding: '2rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout