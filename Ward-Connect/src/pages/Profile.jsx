import React, { useState } from 'react'

const Profile = () => {
  const [user, setUser] = useState({
    fullName: 'John Doe',
    age: 35,
    gender: 'Male',
    contactInfo: '+91 9876543210',
    email: 'john.doe@example.com',
    address: '123 Ward Street',
    wardName: 'Central Ward',
    occupation: 'Software Engineer',
    education: 'Bachelor\'s in Engineering',
    joinedDate: '2025-01-15',
    profilePicture: null
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ ...user })

  const handleSubmit = (e) => {
    e.preventDefault()
    setUser(editForm)
    setIsEditing(false)
  }

  const EditModal = () => (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: '#31363F',
        padding: '2rem',
        borderRadius: '12px',
        width: '90%',
        maxWidth: '500px'
      }}>
        <h2 style={{ color: '#76ABAE', marginBottom: '1.5rem' }}>Edit Profile</h2>
        
        <form onSubmit={handleSubmit}>
          {Object.keys(editForm).map(key => (
            key !== 'profilePicture' && (
              <div key={key} style={{ marginBottom: '1rem' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '0.5rem',
                  color: '#EEEEEE'
                }}>
                  {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                </label>
                <input
                  type={key === 'age' ? 'number' : 'text'}
                  value={editForm[key]}
                  onChange={(e) => setEditForm({
                    ...editForm,
                    [key]: e.target.value
                  })}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '4px',
                    border: '1px solid #76ABAE',
                    backgroundColor: '#222831',
                    color: '#EEEEEE'
                  }}
                />
              </div>
            )
          ))}
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button
              type="submit"
              className="button"
              style={{ flex: 1, backgroundColor: '#76ABAE' }}
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="button"
              style={{ flex: 1, backgroundColor: '#31363F' }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ 
        maxWidth: '800px', 
        margin: '0 auto',
        backgroundColor: '#31363F',
        borderRadius: '12px',
        padding: '2rem'
      }}>
        {/* Profile Header */}
        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            backgroundColor: '#76ABAE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem'
          }}>
            👤
          </div>
          
          <div>
            <h1 style={{ color: '#76ABAE', marginBottom: '0.5rem' }}>{user.fullName}</h1>
            <p style={{ color: '#EEEEEE' }}>{user.wardName}</p>
          </div>
          
          <button
            onClick={() => setIsEditing(true)}
            className="button"
            style={{ marginLeft: 'auto' }}
          >
            Edit Profile
          </button>
        </div>

        {/* Profile Details */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {Object.entries(user).map(([key, value]) => (
            key !== 'profilePicture' && (
              <div key={key} style={{
                padding: '1rem',
                backgroundColor: '#222831',
                borderRadius: '8px'
              }}>
                <strong style={{ color: '#76ABAE' }}>
                  {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:
                </strong>
                <span style={{ marginLeft: '0.5rem', color: '#EEEEEE' }}>
                  {value}
                </span>
              </div>
            )
          ))}
        </div>
      </div>

      {isEditing && <EditModal />}
    </div>
  )
}

export default Profile