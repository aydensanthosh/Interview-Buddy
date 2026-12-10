import { useCallback, useEffect, useRef, useState } from 'react'
import { AuthContext } from './auth.context.js'
import { getMe } from './services/auth.api'
import { clearAuthToken } from '../../services/api'

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null)
  const [initializing, setInitializing] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const authRevision = useRef(0)

  const setUser = useCallback((nextUser) => {
    authRevision.current += 1
    setUserState(nextUser)
  }, [])

  useEffect(() => {
    const requestRevision = authRevision.current
    const getAndSetUser = async () => {
      try {
        const data = await getMe()
        if (authRevision.current === requestRevision && data?.user) {
          setUser(data.user)
        }
      } catch (error) {
        if (error?.response?.status === 401) {
          clearAuthToken()
        }
        console.error('Failed to restore the user session:', error)
      } finally {
        setInitializing(false)
      }
    }

    getAndSetUser()
  }, [setUser])

  const loading = initializing || submitting

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        initializing,
        submitting,
        setLoading: setSubmitting,
        setSubmitting,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
