import axios from 'axios'

const AUTH_TOKEN_KEY = 'interview_buddy_token'

export function getAuthToken() {
  try {
    return window.localStorage.getItem(AUTH_TOKEN_KEY)
  } catch {
    return null
  }
}

export function setAuthToken(token) {
  if (!token) return
  try {
    window.localStorage.setItem(AUTH_TOKEN_KEY, token)
  } catch {
    // Ignore storage errors when browser storage is restricted.
  }
}

export function clearAuthToken() {
  try {
    window.localStorage.removeItem(AUTH_TOKEN_KEY)
  } catch {
    // Ignore storage errors when browser storage is restricted.
  }
}

const api = axios.create({
  baseURL: '',
  withCredentials: true,
})

api.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token && !config.headers?.Authorization) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthToken()
    }
    return Promise.reject(error)
  },
)

export default api
