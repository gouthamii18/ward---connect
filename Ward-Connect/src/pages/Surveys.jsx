
import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const builtInSurveys = [
  {
    id: 1,
    title: 'Household Census 2025',
    description: 'Collects basic demographic and housing information for government planning.'
  },
  {
    id: 2,
    title: 'Education Status Survey',
    description: 'Gathers data on the educational status of all family members.'
  },
  {
    id: 3,
    title: 'Health & Vaccination Survey',
    description: 'Records health and vaccination details for all residents.'
  }
]

const Surveys = () => {
  const { userType } = useAuth()
  const [activeSurvey, setActiveSurvey] = useState(null)
  const [file, setFile] = useState(null)
  const [form, setForm] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [availableSurveys, setAvailableSurveys] = useState(builtInSurveys)

  useEffect(() => {
    // Load surveys from localStorage for frontend-only persistence
    try {
      const stored = localStorage.getItem('availableSurveys')
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setAvailableSurveys(parsed)
          return
        }
      }
    } catch (e) {
      // ignore
    }
    // Persist built-in surveys if nothing stored yet
    try { localStorage.setItem('availableSurveys', JSON.stringify(builtInSurveys)) } catch (e) {}
  }, [])

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Save submission to localStorage (frontend-only persistence)
    try {
      const stored = localStorage.getItem('surveySubmissions')
      const parsed = stored ? JSON.parse(stored) : []
      const next = parsed.concat([{ id: parsed.length + 1, surveyId: activeSurvey.id, answers: form, submittedAt: Date.now() }])
      localStorage.setItem('surveySubmissions', JSON.stringify(next))
    } catch (e) {
      // ignore storage errors
    }
    setSubmitted(true)
    // keep visible for 5s
    setTimeout(() => setSubmitted(false), 5000)
    setFile(null)
    setForm({})
    setActiveSurvey(null)
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 700, margin: '0 auto' }}>
      <h1 style={{ color: '#76ABAE', marginBottom: '2rem' }}>Ward Surveys</h1>
      {!activeSurvey ? (
        <div>
          {userType === 'admin' && (
            <div style={{ marginBottom: 16, textAlign: 'right' }}>
              <button className="button" style={{ background: '#76ABAE' }} onClick={() => {
                const title = prompt('Survey title')
                const description = prompt('Survey description')
                if (title && description) {
                  const stored = localStorage.getItem('availableSurveys')
                  const parsed = stored ? JSON.parse(stored) : availableSurveys
                  const nextId = (parsed && parsed.length ? parsed.reduce((m, s) => Math.max(m, Number(s.id || 0)), 0) : 0) + 1
                  const newSurvey = { id: nextId, title, description }
                  const next = [ ...(parsed || []), newSurvey ]
                  try { localStorage.setItem('availableSurveys', JSON.stringify(next)) } catch (e) {}
                  setAvailableSurveys(next)
                }
              }}>Create Survey</button>
            </div>
          )}
          <div style={{ display: 'grid', gap: '1.5rem' }}>
          {availableSurveys.map(survey => (
            <div key={survey.id} style={{
              background: '#31363F',
              borderRadius: 12,
              padding: '1.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ color: '#76ABAE', marginBottom: 8 }}>{survey.title}</h3>
              <p style={{ color: '#EEEEEE', marginBottom: 16 }}>{survey.description}</p>
              <button className="button" onClick={() => setActiveSurvey(survey)}>
                Take Survey
              </button>
            </div>
          ))}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ background: '#31363F', borderRadius: 12, padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h2 style={{ color: '#76ABAE', marginBottom: 16 }}>{activeSurvey.title}</h2>
          <p style={{ color: '#EEEEEE', marginBottom: 24 }}>{activeSurvey.description}</p>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: '#EEEEEE', display: 'block', marginBottom: 6 }}>Full Name</label>
            <input name="name" value={form.name || ''} onChange={handleInputChange} required />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: '#EEEEEE', display: 'block', marginBottom: 6 }}>Family ID / House No.</label>
            <input name="familyId" value={form.familyId || ''} onChange={handleInputChange} required />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: '#EEEEEE', display: 'block', marginBottom: 6 }}>Upload Document (if required)</label>
            <input type="file" onChange={handleFileChange} />
            {file && <span style={{ color: '#76ABAE', marginLeft: 8 }}>{file.name}</span>}
          </div>
          <button className="button" type="submit" style={{ marginTop: 16 }}>Submit Survey</button>
          <button type="button" className="button" style={{ marginLeft: 12, background: '#222831' }} onClick={() => setActiveSurvey(null)}>Cancel</button>
          {submitted && <div style={{ color: '#76ABAE', marginTop: 16 }}>Survey submitted!</div>}
        </form>
      )}
    </div>
  )
}

export default Surveys