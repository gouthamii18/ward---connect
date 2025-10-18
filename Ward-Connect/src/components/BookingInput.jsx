import React, { useState } from 'react'

const BookingInput = ({ onBook }) => {
  const [location, setLocation] = useState('')

  const handleSubmit = () => {
    if (!location.trim()) return
    onBook(location)
    setLocation('') // Reset after booking
  }

  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <input
        type="text"
        placeholder="Enter your current location (landmark, e.g., Market Square)"
        value={location}
        onChange={e => setLocation(e.target.value)}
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
        onKeyPress={e => {
          if (e.key === 'Enter') {
            e.preventDefault()
            handleSubmit()
          }
        }}
      />
      <small style={{ color: '#B0BEC5' }}>Type your current landmark or address. This helps drivers find you quickly.</small>
    </div>
  )
}

export default BookingInput