import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: 'Ward Meeting',
      content: 'Monthly ward meeting scheduled for this Sunday at 10 AM',
      type: 'meeting',
      date: '2025-10-20',
      postedBy: 'Ward Secretary'
    },
    {
      id: 2,
      title: 'New Park Inauguration',
      content: 'The new community park will be inaugurated next week',
      type: 'inauguration',
      date: '2025-10-25',
      postedBy: 'Ward Administrator'
    }
  ])

  const [filter, setFilter] = useState('all')
  const { userType } = useAuth()
  const isAdmin = userType === 'admin'

  const announcementTypes = ['all', 'meeting', 'inauguration', 'death', 'other']

  const filteredAnnouncements = announcements.filter(announcement => {
    if (filter === 'all') return true
    return announcement.type === filter
  })

  const AnnouncementCard = ({ announcement }) => (
    <div 
      className="card hover-scale"
      style={{ 
        backgroundColor: '#31363F',
        marginBottom: '1rem'
      }}
    >
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'start',
        marginBottom: '1rem'
      }}>
        <div>
          <h3 style={{ color: '#76ABAE', marginBottom: '0.5rem' }}>
            {announcement.title}
          </h3>
          <p style={{ 
            fontSize: '0.8rem',
            color: '#EEEEEE',
            opacity: 0.8
          }}>
            Posted by {announcement.postedBy} on {new Date(announcement.date).toLocaleDateString()}
          </p>
        </div>
        
        {isAdmin && (
          <button
            className="button"
            style={{ 
              padding: '0.25rem 0.5rem',
              backgroundColor: '#31363F',
              border: '1px solid #76ABAE'
            }}
          >
            Delete
          </button>
        )}
      </div>

      <p style={{ marginBottom: '1rem' }}>{announcement.content}</p>
      
      <div style={{
        display: 'inline-block',
        padding: '0.25rem 0.5rem',
        backgroundColor: '#222831',
        borderRadius: '4px',
        fontSize: '0.8rem'
      }}>
        {announcement.type.charAt(0).toUpperCase() + announcement.type.slice(1)}
      </div>
    </div>
  )

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1 style={{ color: '#76ABAE' }}>Ward Announcements</h1>
        {isAdmin && (
          <button
            className="button"
            style={{ backgroundColor: '#76ABAE' }}
            onClick={() => {
              const title = prompt('Announcement title')
              const content = prompt('Announcement content')
              if (title && content) {
                setAnnouncements(prev => ([...prev, { id: prev.length + 1, title, content, type: 'other', date: new Date().toISOString().slice(0,10), postedBy: 'Admin' }]))
              }
            }}
          >
            Add Announcement
          </button>
        )}
      </div>

      {/* Filters */}
      <div style={{ 
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        {announcementTypes.map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: filter === type ? '#76ABAE' : '#31363F',
              border: 'none',
              borderRadius: '4px',
              color: '#EEEEEE',
              cursor: 'pointer'
            }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Announcements List */}
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {filteredAnnouncements.map(announcement => (
          <AnnouncementCard key={announcement.id} announcement={announcement} />
        ))}
      </div>
    </div>
  )
}

export default Announcements