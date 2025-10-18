import React, { useState } from 'react'

const Folders = () => {
  const [folders, setFolders] = useState([
    {
      id: 1,
      name: 'Personal Documents',
      files: [
        { id: 1, name: 'ID Card.pdf', type: 'pdf', size: '1.2 MB' },
        { id: 2, name: 'Address Proof.jpg', type: 'image', size: '2.5 MB' }
      ]
    },
    // More folders...
  ])

  const [selectedFolder, setSelectedFolder] = useState(null)
  const [isCreatingFolder, setIsCreatingFolder] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      setFolders([
        ...folders,
        {
          id: Date.now(),
          name: newFolderName,
          files: []
        }
      ])
      setNewFolderName('')
      setIsCreatingFolder(false)
    }
  }

  const handleFileUpload = (folderId) => {
    // Handle file upload logic
  }

  const FileIcon = ({ type }) => {
    const icons = {
      pdf: '📄',
      image: '🖼️',
      doc: '📝',
      default: '📁'
    }
    return <span style={{ fontSize: '1.5rem' }}>{icons[type] || icons.default}</span>
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1 style={{ color: '#76ABAE' }}>My Files</h1>
        <button
          className="button"
          onClick={() => setIsCreatingFolder(true)}
          style={{ backgroundColor: '#76ABAE' }}
        >
          Create New Folder
        </button>
      </div>

      {/* Create Folder Modal */}
      {isCreatingFolder && (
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
            maxWidth: '400px'
          }}>
            <h2 style={{ color: '#76ABAE', marginBottom: '1.5rem' }}>Create New Folder</h2>
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Enter folder name"
              style={{
                width: '100%',
                padding: '0.5rem',
                marginBottom: '1rem',
                borderRadius: '4px',
                border: '1px solid #76ABAE',
                backgroundColor: '#222831',
                color: '#EEEEEE'
              }}
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={handleCreateFolder}
                className="button"
                style={{ flex: 1, backgroundColor: '#76ABAE' }}
              >
                Create
              </button>
              <button
                onClick={() => setIsCreatingFolder(false)}
                className="button"
                style={{ flex: 1, backgroundColor: '#31363F' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Folders Grid */}
      <div style={{ 
        display: 'grid',
        gap: '1rem',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))'
      }}>
        {folders.map(folder => (
          <div
            key={folder.id}
            className="card hover-scale"
            onClick={() => setSelectedFolder(folder)}
            style={{ 
              backgroundColor: '#31363F',
              cursor: 'pointer'
            }}
          >
            <div style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1rem'
            }}>
              <span style={{ fontSize: '2rem' }}>📁</span>
              <h3 style={{ color: '#76ABAE' }}>{folder.name}</h3>
            </div>
            <p>{folder.files.length} files</p>
          </div>
        ))}
      </div>

      {/* Selected Folder View */}
      {selectedFolder && (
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
            maxWidth: '800px',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem'
            }}>
              <h2 style={{ color: '#76ABAE' }}>{selectedFolder.name}</h2>
              <button
                onClick={() => setSelectedFolder(null)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#EEEEEE',
                  fontSize: '1.5rem',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <button
                onClick={() => handleFileUpload(selectedFolder.id)}
                className="button"
                style={{ backgroundColor: '#76ABAE' }}
              >
                Upload Files
              </button>
            </div>

            {/* Files List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {selectedFolder.files.map(file => (
                <div
                  key={file.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.75rem',
                    backgroundColor: '#222831',
                    borderRadius: '8px'
                  }}
                >
                  <FileIcon type={file.type} />
                  <div style={{ flex: 1 }}>
                    <p style={{ color: '#EEEEEE' }}>{file.name}</p>
                    <p style={{ fontSize: '0.8rem', color: '#76ABAE' }}>{file.size}</p>
                  </div>
                  <button
                    className="button"
                    style={{ padding: '0.25rem 0.5rem' }}
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Folders