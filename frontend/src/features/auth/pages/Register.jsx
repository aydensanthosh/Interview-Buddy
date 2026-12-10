import { useState } from 'react'
import { useNavigate, Link, Navigate } from 'react-router'
import '../auth.form.scss'
import { useAuth } from '../hooks/useAuth'
const Register = () => {

  const navigate = useNavigate();
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [registrationError, setRegistrationError] = useState("")

  const { user, submitting, handleRegister } = useAuth()

  if (user) {
    return <Navigate replace to="/" />
  }

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setRegistrationError("")
    const result = await handleRegister({username,email,password})
    if (result.success) {
      navigate('/')
    } else {
      setRegistrationError(result.message)
    }


  }

  if(submitting){
    return (
      <main className="auth-page">
        <div className="form-container">
          <div className="auth-loading" role="status">
            <span className="loading-spinner" />
            <span>Preparing your account...</span>
          </div>
        </div>
      </main>
    )
  }
  
  return (
        <main className="auth-page">
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="auth-brand">
            <span aria-hidden="true" className="brand-mark">IB</span>
            <span>Interview Buddy</span>
          </div>
          <div className="auth-heading">
            <p className="eyebrow">Get started</p>
            <h1>Create your account</h1>
            <p>Set up your profile and start preparing for what comes next.</p>
          </div>
          {registrationError && <p className="auth-error" role="alert">{registrationError}</p>}
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              autoComplete="username"
              id="username"
              name="username"
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a username"
              required
              type="text"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email address</label>
            <input
              autoComplete="email"
              id="email"
              name="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              type="email"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              autoComplete="new-password"
              id="password"
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
              type="password"
            />
          </div>
          <button className="button primary-button auth-submit" type="submit">Create account</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </main>
  )
}

export default Register