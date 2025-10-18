import React from 'react'
import { useNavigate } from 'react-router-dom'

const LoginChoice = () => {
  const navigate = useNavigate()

  return (
    <div 
      style={{ 
        backgroundColor: '#222831',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#EEEEEE'
      }}
    >
      <div 
        className="card"
        style={{
          width: '100%',
          maxWidth: '400px',
          backgroundColor: '#31363F',
          padding: '2rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}
      >
        <h1 style={{ marginBottom: '2rem' }}>Welcome to Ward Connect</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button
            onClick={() => navigate('/login/user')}
            className="button"
            style={{
              backgroundColor: '#76ABAE',
              color: '#EEEEEE',
              padding: '1rem',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1.1rem'
            }}
          >
            User Login
          </button>
          
          <button
            onClick={() => navigate('/login/admin')}
            className="button"
            style={{
              backgroundColor: '#76ABAE',
              color: '#EEEEEE',
              padding: '1rem',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1.1rem'
            }}
          >
            Admin Login
          </button>
        </div>

        <p style={{ marginTop: '2rem', color: '#76ABAE', cursor: 'pointer' }}
           onClick={() => navigate('/signup/user')}>
          Don't have an account? Sign up
        </p>
      </div>
    </div>
  )
}

export default LoginChoice