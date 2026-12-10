import api, { clearAuthToken, setAuthToken } from '../../../services/api'

export async function register({ username, email, password }) {
  const response = await api.post('/api/auth/register', {
    username,
    email,
    password,
  })
  if (response.data?.token) {
    setAuthToken(response.data.token)
  }
  return response.data
}

export async function login({ email, password }) {
  const response = await api.post('/api/auth/login', {
    email,
    password,
  })
  if (response.data?.token) {
    setAuthToken(response.data.token)
  }
  return response.data
}

export async function logout() {
  try {
    const response = await api.post('/api/auth/logout')
    return response.data
  } finally {
    clearAuthToken()
  }
}

export async function getMe() {
  const response = await api.get('/api/auth/get-me')
  return response.data
}
