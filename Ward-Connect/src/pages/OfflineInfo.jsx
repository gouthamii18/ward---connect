import React from 'react'

const OfflineInfo = () => {
  const emergencyContacts = [
    {
      category: 'Emergency Services',
      contacts: [
        { name: 'Police', number: '100' },
        { name: 'Ambulance', number: '108' },
        { name: 'Fire Department', number: '101' }
      ]
    },
    {
      category: 'Ward Officials',
      contacts: [
        { name: 'Ward Secretary', number: '+91 98765 43210' },
        { name: 'Ward Member', number: '+91 98765 43211' },
        { name: 'Ward Officer', number: '+91 98765 43212' }
      ]
    },
    {
      category: 'Hospitals',
      contacts: [
        { name: 'General Hospital', number: '+91 98765 43213' },
        { name: 'Community Health Center', number: '+91 98765 43214' }
      ]
    },
    {
      category: 'Utilities',
      contacts: [
        { name: 'Electricity Board', number: '+91 98765 43215' },
        { name: 'Water Supply', number: '+91 98765 43216' },
        { name: 'Waste Management', number: '+91 98765 43217' }
      ]
    }
  ]

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#76ABAE', marginBottom: '2rem' }}>Emergency Contacts</h1>

      <div style={{ 
        display: 'grid',
        gap: '2rem',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
      }}>
        {emergencyContacts.map((section, index) => (
          <div 
            key={index}
            className="card"
            style={{ backgroundColor: '#31363F' }}
          >
            <h2 style={{ 
              color: '#76ABAE',
              marginBottom: '1rem',
              fontSize: '1.5rem'
            }}>
              {section.category}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {section.contacts.map((contact, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '1rem',
                    backgroundColor: '#222831',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <p style={{ color: '#EEEEEE' }}>{contact.name}</p>
                    <p style={{ color: '#76ABAE', fontSize: '0.9rem' }}>
                      {contact.number}
                    </p>
                  </div>
                  <a
                    href={`tel:${contact.number.replace(/\s+/g, '')}`}
                    className="button"
                    style={{ 
                      padding: '0.5rem 1rem',
                      textDecoration: 'none',
                      backgroundColor: '#76ABAE'
                    }}
                  >
                    Call
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div 
        style={{ 
          marginTop: '2rem',
          padding: '1rem',
          backgroundColor: '#31363F',
          borderRadius: '8px',
          textAlign: 'center'
        }}
      >
        <p style={{ color: '#76ABAE' }}>
          ⚠️ This page is available offline. Save it for emergencies.
        </p>
      </div>
    </div>
  )
}

export default OfflineInfo