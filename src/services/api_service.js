import axios from 'axios'
import { getToken, removeToken } from './token_service'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
})

// Attach token automatically
api.interceptors.request.use(config => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle expired/invalid token
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      removeToken()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api