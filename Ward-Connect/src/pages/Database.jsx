import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const Database = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('name')
  const [residents, setResidents] = useState([
    { id: 1, familyName: 'Smith', name: 'John Smith', age: 35, education: 'BSc', bloodGroup: 'O+', occupation: 'Engineer' },
    { id: 2, familyName: 'Patel', name: 'Asha Patel', age: 28, education: 'BA', bloodGroup: 'A+', occupation: 'Teacher' },
    { id: 3, familyName: 'Kumar', name: 'Ravi Kumar', age: 42, education: 'Diploma', bloodGroup: 'B+', occupation: 'Mechanic' },
    { id: 4, familyName: 'Nguyen', name: 'Linh Nguyen', age: 31, education: 'MSc', bloodGroup: 'AB+', occupation: 'Nurse' },
    { id: 5, familyName: 'Garcia', name: 'Maria Garcia', age: 50, education: 'High School', bloodGroup: 'O-', occupation: 'Clerk' },
    { id: 6, familyName: 'Kim', name: 'Min Kim', age: 22, education: 'BCom', bloodGroup: 'A-', occupation: 'Student' },
    { id: 7, familyName: 'Singh', name: 'Aman Singh', age: 37, education: 'MBA', bloodGroup: 'B-', occupation: 'Manager' },
    { id: 8, familyName: 'Brown', name: 'Lucy Brown', age: 29, education: 'BSc', bloodGroup: 'O+', occupation: 'Scientist' },
    { id: 9, familyName: 'Silva', name: 'Pedro Silva', age: 45, education: 'MFA', bloodGroup: 'AB-', occupation: 'Artist' },
    { id: 10, familyName: 'Miller', name: 'Sophie Miller', age: 33, education: 'PhD', bloodGroup: 'A+', occupation: 'Researcher' },
    { id: 11, familyName: 'Adams', name: 'Paul Adams', age: 60, education: 'High School', bloodGroup: 'B+', occupation: 'Retired' },
    { id: 12, familyName: 'Hernandez', name: 'Ana Hernandez', age: 26, education: 'BA', bloodGroup: 'O+', occupation: 'Sales' },
    { id: 13, familyName: 'Wang', name: 'Chen Wang', age: 39, education: 'BEng', bloodGroup: 'A+', occupation: 'Electrician' },
    { id: 14, familyName: 'Osei', name: 'Kwame Osei', age: 48, education: 'BSc', bloodGroup: 'O-', occupation: 'Farmer' },
    { id: 15, familyName: 'Dubois', name: 'Claire Dubois', age: 27, education: 'MSc', bloodGroup: 'AB+', occupation: 'Designer' },
    { id: 16, familyName: 'Ivanov', name: 'Sergei Ivanov', age: 52, education: 'Diploma', bloodGroup: 'B+', occupation: 'Driver' },
    { id: 17, familyName: 'Silva', name: 'Rita Silva', age: 19, education: 'High School', bloodGroup: 'A-', occupation: 'Apprentice' },
    { id: 18, familyName: 'Alvarez', name: 'Luis Alvarez', age: 41, education: 'BCom', bloodGroup: 'O+', occupation: 'Accountant' },
    { id: 19, familyName: 'Moyo', name: 'Zanele Moyo', age: 34, education: 'BA', bloodGroup: 'B-', occupation: 'Social Worker' },
    { id: 20, familyName: 'Lee', name: 'Eun Lee', age: 24, education: 'BSc', bloodGroup: 'AB-', occupation: 'Programmer' }
  ])

  const filterOptions = [
    { value: 'name', label: 'Name' },
    { value: 'age', label: 'Age' },
    { value: 'education', label: 'Education' },
    { value: 'bloodGroup', label: 'Blood Group' }
  ]

  const { userType } = useAuth()

  const filteredResidents = residents.filter(resident => {
    const searchValue = searchTerm.toLowerCase()
    switch(filterBy) {
      case 'name':
        return resident.name.toLowerCase().includes(searchValue) ||
               resident.familyName.toLowerCase().includes(searchValue)
      case 'age':
        return resident.age.toString().includes(searchValue)
      case 'education':
        return resident.education.toLowerCase().includes(searchValue)
      case 'bloodGroup':
        return resident.bloodGroup.toLowerCase().includes(searchValue)
      default:
        return true
    }
  })

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#76ABAE', marginBottom: '2rem' }}>Family Database</h1>
      
      {/* Search and Filter Controls */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '2rem',
        backgroundColor: '#31363F',
        padding: '1rem',
        borderRadius: '8px'
      }}>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            border: '1px solid #76ABAE',
            backgroundColor: '#222831',
            color: '#EEEEEE'
          }}
        />
        <select
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            border: '1px solid #76ABAE',
            backgroundColor: '#222831',
            color: '#EEEEEE'
          }}
        >
          {filterOptions.map(option => (
            <option key={option.value} value={option.value}>
              Filter by {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Admin add member */}
      {userType === 'admin' && (
        <div style={{ marginBottom: '1.5rem', background: '#31363F', padding: 12, borderRadius: 8 }}>
          <h3 style={{ color: '#76ABAE' }}>Add New Member</h3>
          <AddMemberForm onAdd={(member) => setResidents(prev => ([...prev, { id: prev.length + 1, ...member }]))} />
        </div>
      )}

      {/* Residents List */}
      <div style={{ 
        display: 'grid', 
        gap: '1rem', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
      }}>
        {filteredResidents.map(resident => (
          <div 
            key={resident.id} 
            className="card hover-scale"
            style={{ backgroundColor: '#31363F', padding: '1rem', borderRadius: 12 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <h3 style={{ color: '#76ABAE', marginBottom: 8 }}>{resident.name}</h3>
              {userType === 'admin' && (
                <button className="button" style={{ background: '#f44336' }} onClick={() => setResidents(prev => prev.filter(r => r.id !== resident.id))}>Delete</button>
              )}
            </div>
            <p><strong>Family Name:</strong> {resident.familyName}</p>
            <p><strong>Age:</strong> {resident.age}</p>
            <p><strong>Education:</strong> {resident.education}</p>
            <p><strong>Blood Group:</strong> {resident.bloodGroup}</p>
            <p><strong>Occupation:</strong> {resident.occupation}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const AddMemberForm = ({ onAdd }) => {
  const [m, setM] = React.useState({ familyName: '', name: '', age: '', education: '', bloodGroup: '', occupation: '' })
  return (
    <form onSubmit={(e) => { e.preventDefault(); onAdd({ ...m, age: Number(m.age) }); setM({ familyName: '', name: '', age: '', education: '', bloodGroup: '', occupation: '' }) }} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <input placeholder="Family Name" value={m.familyName} onChange={e => setM({ ...m, familyName: e.target.value })} />
      <input placeholder="Full Name" value={m.name} onChange={e => setM({ ...m, name: e.target.value })} />
      <input placeholder="Age" value={m.age} onChange={e => setM({ ...m, age: e.target.value })} style={{ width: 80 }} />
      <input placeholder="Education" value={m.education} onChange={e => setM({ ...m, education: e.target.value })} />
      <input placeholder="Blood Group" value={m.bloodGroup} onChange={e => setM({ ...m, bloodGroup: e.target.value })} style={{ width: 100 }} />
      <input placeholder="Occupation" value={m.occupation} onChange={e => setM({ ...m, occupation: e.target.value })} />
      <button className="button" type="submit">Add</button>
    </form>
  )
}

export default Database