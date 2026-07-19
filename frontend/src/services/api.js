import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export const classifyWaste = async (item) => {
  const { data } = await api.post('/api/classify', { item })
  return data
}

export const fetchHistory = async (limit = 50) => {
  const { data } = await api.get('/api/history', { params: { limit } })
  return data
}

export const fetchAnalytics = async () => {
  const { data } = await api.get('/api/analytics')
  return data
}

export const fetchCenters = async (type = 'all') => {
  const { data } = await api.get('/api/centers', { params: { type } })
  return data
}

export default api
