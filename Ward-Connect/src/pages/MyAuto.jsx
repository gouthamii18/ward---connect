import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../api/api'

const initialAutos = [
  {
    id: 1,
    driverName: 'John Driver',
    autoName: 'City Auto',
    contactNumber: '+91 9876543210',
    regNumber: 'KL-01-AB-1234',
    status: 'Available',
    location: ''
  },
  {
    id: 2,
    driverName: 'Asha Kumar',
    autoName: 'Green Ride',
    contactNumber: '+91 9876501234',
    regNumber: 'KL-02-XY-5678',
    status: 'Available',
    location: ''
  },
  {
    id: 3,
    driverName: 'Ravi Singh',
    autoName: 'Quick Auto',
    contactNumber: '+91 9876512345',
    regNumber: 'KL-03-ZZ-4321',
    status: 'Available',
    location: ''
  },
  {
    id: 4,
    driverName: 'Priya Das',
    autoName: 'Ward Wheels',
    contactNumber: '+91 9876523456',
    regNumber: 'KL-04-AA-8765',
    status: 'Available',
    location: ''
  }
]

const MyAuto = () => {
  const [userType, setUserTypeState] = useState(null) // local role choice 'driver' or 'user'
  const [autos, setAutos] = useState(initialAutos)
  const [bookingLocation, setBookingLocation] = useState('')
  const [bookedAutoId, setBookedAutoId] = useState(null)
  const [driverStatus, setDriverStatus] = useState('Available')
  const [driverRequests, setDriverRequests] = useState([])
  const [newDriver, setNewDriver] = useState({
    driverName: '',
    autoName: '',
    contactNumber: '',
    regNumber: ''
  })
  const { userType: authType, user } = useAuth()

  // If logged in as driver, default to driver dashboard
  useEffect(() => {
    if (authType === 'driver') {
      setUserTypeState('driver')
    }
  }, [authType])

  // Load autos from localStorage on mount (frontend-only persistence)
  useEffect(() => {
    const stored = localStorage.getItem('autos')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAutos(parsed)
        }
      } catch (e) {
        // ignore parse errors
      }
    }
    const storedBooked = localStorage.getItem('bookedAutoId')
    if (storedBooked) setBookedAutoId(Number(storedBooked))
  }, [])

  const persistAutos = (nextAutos) => {
    setAutos(nextAutos)
    try { localStorage.setItem('autos', JSON.stringify(nextAutos)) } catch (e) {}
  }

  // Attractive role selection
  const RoleSelection = () => (
    <div className="card" style={{ maxWidth: 420, margin: '0 auto', background: '#31363F', borderRadius: 16, padding: '2.5rem 2rem', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.12)' }}>
      <h2 style={{ marginBottom: '2rem', color: '#76ABAE', fontWeight: 700, fontSize: '2rem' }}>Who are you?</h2>
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
        <button 
          className="button"
          onClick={() => setUserTypeState('user')}
          style={{ flex: 1, fontSize: '1.2rem', padding: '1.2rem', border: '2px solid #76ABAE', background: '#222831', color: '#76ABAE', borderRadius: 12, fontWeight: 600, transition: 'all 0.2s' }}
        >
          <span role="img" aria-label="user" style={{ fontSize: '2rem', display: 'block', marginBottom: 8 }}>👤</span>
          User
        </button>
        <button 
          className="button"
          onClick={() => setUserTypeState('driver')}
          style={{ flex: 1, fontSize: '1.2rem', padding: '1.2rem', border: '2px solid #76ABAE', background: '#222831', color: '#76ABAE', borderRadius: 12, fontWeight: 600, transition: 'all 0.2s' }}
        >
          <span role="img" aria-label="driver" style={{ fontSize: '2rem', display: 'block', marginBottom: 8 }}>🛺</span>
          Driver
        </button>
      </div>
    </div>
  )

  // User can book autos
  const handleBook = (autoId) => {
    if (!bookingLocation.trim()) return
    const updated = autos.map(auto => auto.id === autoId ? { ...auto, status: 'Booked', location: bookingLocation } : auto)
    persistAutos(updated)
    setBookedAutoId(autoId)
    try { localStorage.setItem('bookedAutoId', String(autoId)) } catch (e) {}
    setBookingLocation('')
    setDriverRequests(prev => ([...prev, { autoId, location: bookingLocation }]))
  }

  // Driver can set status
  const handleDriverStatus = (status) => {
    setDriverStatus(status)
    // update local state and persist
    const username = user ? user.username : null
    const updated = autos.map(a => ((username && a.driverName === username) || a.driverName === 'You') ? { ...a, status } : a)
    persistAutos(updated)
  }

  // Driver can add new driver
  const handleAddDriver = (e) => {
    e.preventDefault()
    if (!newDriver.driverName || !newDriver.autoName || !newDriver.contactNumber || !newDriver.regNumber) return
    const nextId = autos.reduce((max, a) => Math.max(max, Number(a.id || 0)), 0) + 1
    const newAuto = { id: nextId, ...newDriver, status: 'Available', location: '' }
    persistAutos([ ...autos, newAuto ])
    setNewDriver({ driverName: '', autoName: '', contactNumber: '', regNumber: '' })
  }

  // User view
  const AutoList = () => (
    <div>
      <h2 style={{ marginBottom: '2rem', color: '#76ABAE' }}>Available Autos</h2>
      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Enter your current location (landmark, e.g., Market Square)"
          value={bookingLocation}
          onChange={e => setBookingLocation(e.target.value)}
          aria-label="booking-location"
          autoComplete="off"
          autoFocus={false}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: 8,
            border: '1px solid rgba(118,171,174,0.08)',
            background: '#222831',
            color: '#EEEEEE',
            fontSize: '1rem',
            marginBottom: '0.5rem',
            caretColor: '#76ABAE'
          }}
        />
        <small style={{ color: '#B0BEC5' }}>Type your current landmark or address. This helps drivers find you quickly.</small>
      </div>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {autos.map(auto => (
          <div key={auto.id} className="card hover-scale" style={{ border: bookedAutoId === auto.id ? '2px solid #f44336' : 'none' }}>
            <h3>{auto.autoName}</h3>
            <p>Driver: {auto.driverName}</p>
            <p>Contact: {auto.contactNumber}</p>
            <p>Reg. No: {auto.regNumber}</p>
            {auto.status === 'Booked' && auto.location && (
              <p style={{ color: '#76ABAE', fontSize: '0.95rem' }}>Booked from: {auto.location}</p>
            )}
            <div 
              style={{ 
                padding: '0.5rem',
                borderRadius: '4px',
                backgroundColor: auto.status === 'Available' ? '#4CAF50' : '#f44336',
                color: '#fff',
                display: 'inline-block',
                marginTop: '1rem',
                marginRight: '0.5rem',
                fontWeight: 600
              }}
            >
              {auto.status === 'Booked' ? 'Booked' : 'Available'}
            </div>
          {auto.status === 'Available' && (
  <button
    className="button"
    style={{ marginLeft: 8, background: '#76ABAE', color: '#222831', fontWeight: 600 }}
    onClick={() => handleBook(auto.id)}
    disabled={!bookingLocation.trim()}
  >
    Book
  </button>
)}
{auto.status === 'Booked' && (
  <button
    style={{ 
      marginLeft: 8,
      background: '#f44336',  // red background
      color: '#fff',
      border: 'none',
      fontWeight: 800,
      cursor: 'not-allowed'
    }}
    disabled
  >
    Booked
  </button>
)}

          </div>
        ))}
      </div>
    </div>
  )

  // Driver view
  const DriverDashboard = () => (
    <div>
      <h2 style={{ marginBottom: '2rem', color: '#76ABAE' }}>Driver Dashboard</h2>
      {/* Your Auto (editable) */}
      <div style={{ marginBottom: '1.5rem', background: '#31363F', padding: 16, borderRadius: 8 }}>
        <h3 style={{ color: '#76ABAE' }}>Your Auto</h3>
        {(() => {
          const username = user ? user.username : null
          const yourAuto = autos.find(a => (username && a.driverName === username) || a.driverName === 'You')
          if (!yourAuto) return <p style={{ color: '#EEEEEE' }}>No auto registered for your account.</p>
          return (
            <form onSubmit={(e) => { e.preventDefault(); /* changes already saved via onChange */ }} style={{ display: 'grid', gap: 8 }}>
              <input value={yourAuto.autoName} onChange={(e) => setAutos(prev => prev.map(a => a.id === yourAuto.id ? { ...a, autoName: e.target.value } : a))} />
              <input value={yourAuto.contactNumber} onChange={(e) => setAutos(prev => prev.map(a => a.id === yourAuto.id ? { ...a, contactNumber: e.target.value } : a))} />
              <input value={yourAuto.regNumber} onChange={(e) => setAutos(prev => prev.map(a => a.id === yourAuto.id ? { ...a, regNumber: e.target.value } : a))} />
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="button" onClick={() => handleDriverStatus('Available')}>Set Available</button>
                <button type="button" className="button" onClick={() => handleDriverStatus('On Leave')} style={{ background: '#f44336' }}>Set On Leave</button>
              </div>
            </form>
          )
        })()}
      </div>
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{ color: '#EEEEEE', marginRight: 12 }}>Set your auto status:</span>
        <button className="button" style={{ background: driverStatus === 'Available' ? '#4CAF50' : '#31363F', marginRight: 8 }} onClick={() => handleDriverStatus('Available')}>Available</button>
        <button className="button" style={{ background: driverStatus === 'On Leave' ? '#f44336' : '#31363F' }} onClick={() => handleDriverStatus('On Leave')}>On Leave</button>
      </div>
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#76ABAE' }}>Requests from Users</h3>
        {driverRequests.length === 0 ? (
          <p style={{ color: '#EEEEEE' }}>No requests yet.</p>
        ) : (
          <ul style={{ color: '#EEEEEE' }}>
            {driverRequests.map((req, idx) => (
              <li key={idx}>Auto ID {req.autoId} requested from: {req.location} <button className="button" style={{ marginLeft: 8, background: '#4CAF50' }}>Accept</button> <button className="button" style={{ marginLeft: 4, background: '#f44336' }}>Reject</button></li>
            ))}
          </ul>
        )}
      </div>
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#76ABAE' }}>Add New Driver</h3>
        <form onSubmit={handleAddDriver} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input type="text" placeholder="Driver Name" value={newDriver.driverName} onChange={e => setNewDriver({ ...newDriver, driverName: e.target.value })} style={{ flex: 1, minWidth: 120 }} />
          <input type="text" placeholder="Auto Name" value={newDriver.autoName} onChange={e => setNewDriver({ ...newDriver, autoName: e.target.value })} style={{ flex: 1, minWidth: 120 }} />
          <input type="text" placeholder="Contact Number" value={newDriver.contactNumber} onChange={e => setNewDriver({ ...newDriver, contactNumber: e.target.value })} style={{ flex: 1, minWidth: 120 }} />
          <input type="text" placeholder="Reg. Number" value={newDriver.regNumber} onChange={e => setNewDriver({ ...newDriver, regNumber: e.target.value })} style={{ flex: 1, minWidth: 120 }} />
          <button type="submit" className="button" style={{ background: '#76ABAE', color: '#222831', fontWeight: 600 }}>Add Driver</button>
        </form>
      </div>
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: '#76ABAE' }}>All Autos</h3>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {autos.map(auto => (
            <div key={auto.id} className="card hover-scale" style={{ border: auto.status === 'Booked' ? '2px solid #f44336' : 'none' }}>
              <h3>{auto.autoName}</h3>
              <p>Driver: {auto.driverName}</p>
              <p>Contact: {auto.contactNumber}</p>
              <p>Reg. No: {auto.regNumber}</p>
              <div 
                style={{ 
                  padding: '0.5rem',
                  borderRadius: '4px',
                  backgroundColor: auto.status === 'Available' ? '#4CAF50' : '#f44336',
                  color: '#fff',
                  display: 'inline-block',
                  marginTop: '1rem',
                  fontWeight: 600
                }}
              >
                {auto.status}
              </div>
              {auto.status === 'Booked' && (
                <button
                  className="button"
                  style={{ marginLeft: 8, background: '#FF9800' }}
                  onClick={() => {
                    // driver can unbook via API
                    api.unbookAuto(auto.id).then(resp => {
                      if (resp.data) {
                        // update local state
                        const updated = autos.map(a => a.id === auto.id ? { ...a, status: 'Available', location: '' } : a)
                        persistAutos(updated)
                      }
                    }).catch(() => {
                      // fallback: update local state even if API fails
                      const updated = autos.map(a => a.id === auto.id ? { ...a, status: 'Available', location: '' } : a)
                      persistAutos(updated)
                    })
                  }}
                >
                  Unbook
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ padding: '2rem' }}>
      {!userType ? (
        <RoleSelection />
      ) : (
        userType === 'user' ? <AutoList /> : <DriverDashboard />
      )}
    </div>
  )
}

export default MyAuto