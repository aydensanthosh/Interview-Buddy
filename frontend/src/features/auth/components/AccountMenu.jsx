import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { useInterview } from '../../interview/hooks/useInterview'
import './account-menu.scss'

const AccountMenu = ({ compact = false }) => {
  const { user, handleLogout } = useAuth()
  const { resetInterviewState } = useInterview()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const displayName = user?.username ?? user?.email ?? user?.user_email ?? 'Account'

  const onLogout = async () => {
    setError('')
    setIsLoggingOut(true)
    const loggedOut = await handleLogout()

    if (loggedOut) {
      resetInterviewState()
      navigate('/login', { replace: true })
      return
    }

    setError('Could not log out. Please try again.')
    setIsLoggingOut(false)
  }

  return (
    <div className={`account-menu${compact ? ' is-compact' : ''}`}>
      <span className="account-name" title={displayName}>{displayName}</span>
      <button className="account-logout" disabled={isLoggingOut} onClick={onLogout} type="button">
        {isLoggingOut ? 'Logging out...' : 'Log out'}
      </button>
      {error && <p className="account-error" role="alert">{error}</p>}
    </div>
  )
}

export default AccountMenu
