
import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../api/api'

const initialMedia = [
  {
    id: 1,
    type: 'image',
    url: 'https://example.com/image1.jpg',
    title: 'Community Event',
    uploadedBy: 'John Doe',
    uploadDate: '2025-10-14',
    folder: 'Events'
  },
  {
    id: 2,
    type: 'document',
    url: '',
    title: 'Ward Meeting Minutes',
    uploadedBy: 'Admin',
    uploadDate: '2025-10-10',
    folder: 'Documents'
  }
]

const MediaArchive = () => {
  const [media, setMedia] = useState(initialMedia)
  const [filter, setFilter] = useState('all') // 'all', 'images', 'documents'
  const [folders, setFolders] = useState(['Events', 'Documents'])
  const [newFolder, setNewFolder] = useState('')
  const [selectedFolder, setSelectedFolder] = useState('all')
  const [file, setFile] = useState(null)
  const [fileTitle, setFileTitle] = useState('')
  const [fileType, setFileType] = useState('image')

  const filteredMedia = media.filter(item => {
    if (selectedFolder !== 'all' && item.folder !== selectedFolder) return false
    if (filter === 'all') return true
    return item.type === filter
  })

  const handleAddFolder = (e) => {
    e.preventDefault()
    if (newFolder.trim() && !folders.includes(newFolder.trim())) {
      setFolders([...folders, newFolder.trim()])
      setNewFolder('')
    }
  }

  const handleFileUpload = (e) => {
    e.preventDefault()
    if (!file || !fileTitle.trim() || selectedFolder === 'all') return

    // Build form data and upload
    const fd = new FormData()
    fd.append('file', file)
    fd.append('title', fileTitle)
    fd.append('folder', selectedFolder)
    fd.append('type', fileType)

    api.uploadMedia(fd).then(res => {
      if (res.data && res.data.success) {
        const url = res.data.url || ''
        setMedia([
          ...media,
          {
            id: media.length + 1,
            type: fileType,
            url: url,
            title: fileTitle,
            uploadedBy: 'You',
            uploadDate: new Date().toISOString().slice(0, 10),
            folder: selectedFolder
          }
        ])
        setFile(null)
        setFileTitle('')
      } else {
        // upload failed — still add placeholder
        setMedia([
          ...media,
          {
            id: media.length + 1,
            type: fileType,
            url: '',
            title: fileTitle + ' (upload failed)',
            uploadedBy: 'You',
            uploadDate: new Date().toISOString().slice(0, 10),
            folder: selectedFolder
          }
        ])
      }
    }).catch(() => {
      setMedia([
        ...media,
        {
          id: media.length + 1,
          type: fileType,
          url: '',
          title: fileTitle + ' (upload error)',
          uploadedBy: 'You',
          uploadDate: new Date().toISOString().slice(0, 10),
          folder: selectedFolder
        }
      ])
    })
  }

  const { userType } = useAuth()

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#76ABAE', marginBottom: '2rem' }}>Media Archive</h1>

      {/* Folder Controls */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select value={selectedFolder} onChange={e => setSelectedFolder(e.target.value)} style={{ padding: '0.6rem 0.8rem', borderRadius: 999, background: '#222831', color: '#EEEEEE', border: '1px solid #76ABAE' }}>
            <option value="all">All Folders</option>
            {folders.map(folder => <option key={folder} value={folder}>{folder}</option>)}
          </select>
          <div style={{ color: '#B0BEC5' }}>|</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7C3 5.89543 3.89543 5 5 5H9L11 7H19C20.1046 7 21 7.89543 21 9V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V7Z" stroke="#76ABAE" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span style={{ color: '#B0BEC5' }}>Folders</span>
          </div>
        </div>
        <form onSubmit={handleAddFolder} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="New folder name"
            value={newFolder}
            onChange={e => setNewFolder(e.target.value)}
            style={{ padding: '0.6rem 0.8rem', borderRadius: 999, border: '1px solid #76ABAE', background: '#222831', color: '#EEEEEE' }}
          />
          <button type="submit" className="button" style={{ padding: '0.6rem 1rem' }}>+ Add</button>
        </form>
      </div>

      {/* Upload Controls */}
      <form onSubmit={handleFileUpload} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="File title"
          value={fileTitle}
          onChange={e => setFileTitle(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: 4 }}
        />
        <select value={fileType} onChange={e => setFileType(e.target.value)} style={{ padding: '0.5rem', borderRadius: 4 }}>
          <option value="image">Image</option>
          <option value="document">Document</option>
        </select>
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <button type="submit" className="button" disabled={selectedFolder === 'all'}>Upload</button>
      </form>

      {/* Filter Controls */}
      <div style={{ 
        marginBottom: '2rem',
        display: 'flex',
        gap: '1rem'
      }}>
        {['all', 'images', 'documents'].map(filterType => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: filter === filterType ? '#76ABAE' : '#31363F',
              border: 'none',
              borderRadius: '4px',
              color: '#EEEEEE',
              cursor: 'pointer'
            }}
          >
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div style={{ 
        display: 'grid',
        gap: '1rem',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))'
      }}>
        {filteredMedia.map(item => (
          <div 
            key={item.id}
            className="card hover-scale"
            style={{ backgroundColor: '#31363F', padding: '1rem', borderRadius: 12 }}
          >
            <div style={{ 
              aspectRatio: '16/9',
              backgroundColor: '#222831',
              marginBottom: '1rem',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem'
            }}>
              {item.type === 'image' ? '🖼️' : '📄'}
            </div>
            
            <h3 style={{ color: '#76ABAE', marginBottom: '0.5rem' }}>
              {item.title}
            </h3>
            
            <p style={{ fontSize: '0.9rem', color: '#EEEEEE' }}>
              Uploaded by: {item.uploadedBy}
            </p>
            
            <p style={{ fontSize: '0.9rem', color: '#EEEEEE' }}>
              Date: {new Date(item.uploadDate).toLocaleDateString()}
            </p>
            <p style={{ fontSize: '0.9rem', color: '#EEEEEE' }}>
              Folder: {item.folder}
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                className="button"
                style={{ 
                  marginTop: '1rem',
                  flex: 1,
                  backgroundColor: '#76ABAE'
                }}
                onClick={() => {
                  // try to open the file url if available
                  if (item.url) window.open(item.url, '_blank')
                }}
              >
                Download
              </button>
              {userType === 'admin' && (
                <button className="button" style={{ marginTop: '1rem', background: '#f44336' }} onClick={() => setMedia(prev => prev.filter(m => m.id !== item.id))}>Delete</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MediaArchive