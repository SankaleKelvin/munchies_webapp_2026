const TOKEN_KEY = 'token'
const USER_KEY = 'user'
const ABILITIES_KEY = 'abilities'


export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(ABILITIES_KEY)
}

export function setUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function getUser() {
  return JSON.parse(localStorage.getItem(USER_KEY))
}

export function setAbilities(abilities) {
  localStorage.setItem(ABILITIES_KEY, JSON.stringify(abilities))
}

export function getAbilities() {
  return JSON.parse(localStorage.getItem(ABILITIES_KEY))
}
