import axios from 'axios'
import { BASE_URL } from './config'

const api = {
  // Auth endpoints
  login: (credentials) => axios.post(`${BASE_URL}/auth/login`, credentials),
  signup: (userData) => axios.post(`${BASE_URL}/auth/signup`, userData),
  
  // Surveys
  getSurveys: () => axios.get(`${BASE_URL}/surveys`),
  createSurvey: (surveyData) => axios.post(`${BASE_URL}/surveys`, surveyData),
  
  // Chat
  getMessages: () => axios.get(`${BASE_URL}/chat/messages`),
  sendMessage: (message) => axios.post(`${BASE_URL}/chat/messages`, message),
  
  // Announcements
  getAnnouncements: () => axios.get(`${BASE_URL}/announcements`),
  createAnnouncement: (announcement) => axios.post(`${BASE_URL}/announcements`, announcement),
  
  // MyAuto
  getAutos: () => axios.get(`${BASE_URL}/autos`),
  updateAuto: (autoId, autoData) => axios.put(`${BASE_URL}/autos/${autoId}`, autoData),
  // Media
  uploadMedia: (formData) => axios.post(`${BASE_URL}/media/upload`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  // Autos
  unbookAuto: (autoId) => axios.post(`${BASE_URL}/autos/${autoId}/unbook`),
}

export default api