import { useContext } from 'react'
import { AuthContext } from '../auth.context.js'
import { register, login, logout, getMe } from '../services/auth.api'

function getErrorMessage(error, fallback) {
  const responseData = error?.response?.data
  if (typeof responseData === 'string' && responseData.trim()) {
    return responseData
  }
  if (responseData?.message) {
    return responseData.message
  }
  return fallback
}

// Creation of Hook Layer
export const useAuth = () => {
  const context = useContext(AuthContext)
  const { user, setUser, loading, initializing, submitting, setSubmitting } = context

  const handleLogin = async ({ email, password }) => {
    setSubmitting(true)
    let credentialsAccepted = false
    try {
      const data = await login({ email, password })
      if (!data?.user) {
        throw new Error('Login response did not include a user.')
      }
      credentialsAccepted = true
      const session = await getMe()
      if (!session?.user) {
        throw new Error('Login session could not be restored.')
      }
      setUser(session.user)
      return { success: true }
    } catch (error) {
      console.error('Login failed:', error)
      if (credentialsAccepted) {
        return {
          success: false,
          message: 'Your credentials were accepted, but the session could not be verified. Check the backend cookie and CORS settings.',
        }
      }
      return {
        success: false,
        message: getErrorMessage(error, 'Unable to reach the login service. Please try again.'),
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleRegister = async ({ username, email, password }) => {
    setSubmitting(true)
    let accountCreated = false
    try {
      const data = await register({ username, email, password })
      if (!data?.user) {
        throw new Error('Registration response did not include a user.')
      }
      accountCreated = true
      const session = await getMe()
      if (!session?.user) {
        throw new Error('Registration session could not be restored.')
      }
      setUser(session.user)
      return { success: true }
    } catch (error) {
      console.error('Registration failed:', error)
      if (accountCreated) {
        return {
          success: false,
          message: 'Your account was created, but the session could not be verified. Please try signing in.',
        }
      }
      return {
        success: false,
        message: getErrorMessage(error, 'Registration failed. Please try again.'),
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      setUser(null)
      return true
    } catch (error) {
      console.error('Logout failed:', error)
      return false
    }
  }

  return { user, loading, initializing, submitting, handleLogin, handleLogout, handleRegister }
}
