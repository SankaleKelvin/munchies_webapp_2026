import { ref } from 'vue'
import api from './api_service'
import { setToken, setUser, setAbilities, removeToken, getToken } from './token_service'

export const isAuthenticated = ref(!!getToken())

// LOGIN
export async function login(credentials) {
  const response = await api.post('/login-user', credentials)

  const { token, User, abilities } = response.data

  setToken(token)
  setUser(User)
  setAbilities(abilities)

  return User
}

// LOGOUT
export async function logout() {
  try {
    await api.post('/logout-user')
    removeToken()
  } catch (e) {
    console.log('Logout error (safe):', e)
  }
}

// GET USER (optional)
export async function fetchUser() {
  const response = await api.get('/user')
  return response.data
}
