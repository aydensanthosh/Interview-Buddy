import { useState } from 'react'
import {useNavigate, Link} from 'react-router'
import '../auth.form.scss'
import { useAuth } from '../hooks/useAuth'
const Login = () => {

  const {loading,handleLogin} = useAuth()
  const navigate= useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loginError, setLoginError] = useState("")

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setLoginError("")
    const loggedIn = await handleLogin({email,password})
    if (loggedIn) {
      navigate('/')
    } else {
      setLoginError("Login failed. Please check your credentials and try again.")
    }
  }

  if(loading){
    return (
      <main className="auth-page">
        <div className="form-container">
          <div className="auth-loading" role="status">
            <span className="loading-spinner" />
            <span>Preparing your sign-in...</span>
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
            <p className="eyebrow">Welcome back</p>
            <h1>Sign in to your account</h1>
            <p>Continue building confidence for your next interview.</p>
          </div>
          {loginError && <p className="auth-error" role="alert">{loginError}</p>}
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
              autoComplete="current-password"
              id="password"
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              type="password"
            />
          </div>
          <button className="button primary-button auth-submit" type="submit">Sign in</button>
        </form>
        <p className="auth-switch">New to Interview Buddy? <Link to="/register">Create an account</Link></p>
      </div>
    </main>
  )
}

export default Login