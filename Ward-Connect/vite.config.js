import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A tiny in-memory dev API is added here so the frontend can persist autos and
// survey submissions for the lifetime of the Vite dev server. Data will reset
// when the server restarts (which matches the requirement).
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false
      }
    }
  },
  // configureServer runs only in dev. We add middleware that responds to /api/*
  // requests before the proxy. This keeps the change local to `npm run dev`.
  configureServer(server) {
    // initial in-memory data
    let autos = [
      { id: 1, driverName: 'John Driver', autoName: 'City Auto', contactNumber: '+91 9876543210', regNumber: 'KL-01-AB-1234', status: 'Available', location: '' },
      { id: 2, driverName: 'Asha Kumar', autoName: 'Green Ride', contactNumber: '+91 9876501234', regNumber: 'KL-02-XY-5678', status: 'Available', location: '' },
      { id: 3, driverName: 'Ravi Singh', autoName: 'Quick Auto', contactNumber: '+91 9876512345', regNumber: 'KL-03-ZZ-4321', status: 'Available', location: '' },
      { id: 4, driverName: 'Priya Das', autoName: 'Ward Wheels', contactNumber: '+91 9876523456', regNumber: 'KL-04-AA-8765', status: 'Available', location: '' }
    ]

    let surveys = [
      { id: 1, title: 'Household Census 2025', description: 'Collects basic demographic and housing information for government planning.' },
      { id: 2, title: 'Education Status Survey', description: 'Gathers data on the educational status of all family members.' },
      { id: 3, title: 'Health & Vaccination Survey', description: 'Records health and vaccination details for all residents.' }
    ]

    let submissions = []

    // helper to read JSON body
    const readBody = (req) => new Promise((resolve, reject) => {
      let data = ''
      req.on('data', chunk => data += chunk)
      req.on('end', () => {
        if (!data) return resolve(null)
        try { resolve(JSON.parse(data)) } catch (err) { resolve(null) }
      })
      req.on('error', reject)
    })

    server.middlewares.use(async (req, res, next) => {
      try {
        const { method, url } = req

        // AUTOS
        if (url === '/api/autos' && method === 'GET') {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(autos))
          return
        }

        if (url === '/api/autos' && method === 'POST') {
          const body = await readBody(req)
          const newAuto = { id: autos.length + 1, status: 'Available', location: '', ...(body || {}) }
          autos.push(newAuto)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(newAuto))
          return
        }

        // PUT /api/autos/:id
        if (url.startsWith('/api/autos/') && (method === 'PUT' || method === 'PATCH')) {
          const id = parseInt(url.split('/').pop())
          const body = await readBody(req)
          autos = autos.map(a => a.id === id ? { ...a, ...(body || {}) } : a)
          const updated = autos.find(a => a.id === id)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(updated || {}))
          return
        }

        // SURVEYS
        if (url === '/api/surveys' && method === 'GET') {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(surveys))
          return
        }

        if (url === '/api/surveys' && method === 'POST') {
          const body = await readBody(req)
          const newSurvey = { id: surveys.length + 1, ...(body || {}) }
          surveys.push(newSurvey)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(newSurvey))
          return
        }

        // submit survey -> store submission
        if (url === '/api/surveys/submit' && method === 'POST') {
          const body = await readBody(req)
          const record = { id: submissions.length + 1, submittedAt: Date.now(), ...(body || {}) }
          submissions.push(record)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: true }))
          return
        }

        // allow other requests to fall through (including proxy to backend)
        next()
      } catch (err) {
        // on error, just pass through
        next()
      }
    })
  }
})