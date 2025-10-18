
import React, { useState, useRef, useEffect } from 'react'

const initialMessages = [
  { id: 1, sender: 'Alice', content: 'Welcome to the ward group chat!', timestamp: Date.now() - 60000 },
  { id: 2, sender: 'Bob', content: 'Hi everyone!', timestamp: Date.now() - 40000 },
  { id: 3, sender: 'You', content: 'Hello! Excited to be here.', timestamp: Date.now() - 20000 },
]

const Chat = () => {
  const [messages, setMessages] = useState(initialMessages)
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return
    setMessages(prev => ([
      ...prev,
      {
        id: prev.length + 1,
        sender: 'You',
        content: newMessage,
        timestamp: Date.now()
      }
    ]))
    setNewMessage('')
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '70vh',
      maxWidth: 600,
      margin: '0 auto',
      background: '#31363F',
      borderRadius: 12,
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      padding: '1rem'
    }}>
      <h2 style={{ color: '#76ABAE', marginBottom: '1rem', textAlign: 'center' }}>Ward Group Chat</h2>
      <div style={{
        flex: 1,
        overflowY: 'auto',
        background: '#222831',
        borderRadius: 8,
        padding: '1rem',
        marginBottom: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            alignSelf: msg.sender === 'You' ? 'flex-end' : 'flex-start',
            background: msg.sender === 'You' ? '#76ABAE' : '#31363F',
            color: msg.sender === 'You' ? '#222831' : '#EEEEEE',
            borderRadius: '16px',
            padding: '0.75rem 1.25rem',
            maxWidth: '80%',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
          }}>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 2 }}>{msg.sender}</div>
            <div style={{ fontSize: '1.05rem' }}>{msg.content}</div>
            <div style={{ fontSize: '0.8rem', color: '#B0BEC5', marginTop: 4 }}>{new Date(msg.timestamp).toLocaleTimeString()}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={newMessage}
          onChange={e => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: 8,
            border: 'none',
            background: '#222831',
            color: '#EEEEEE',
            fontSize: '1rem'
          }}
        />
        <button type="submit" className="button" style={{ minWidth: 80 }}>Send</button>
      </form>
    </div>
  )
}

export default Chat