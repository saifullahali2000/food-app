import {useState} from 'react'
import Cookies from 'js-cookie'
import {useNavigate, Navigate} from 'react-router-dom'
import {signIn} from '../../api/auth'
import './index.css'

const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  if (Cookies.get('jwt_token')) {
    return <Navigate to="/" replace />
  }

  const submitForm = async event => {
    event.preventDefault()
    setShowSubmitError(false)

    if (!email || !password) {
      return
    }

    setLoading(true)

    try {
      const {ok, token, message} = await signIn({email, password})

      if (ok && token) {
        Cookies.set('jwt_token', token, {expires: 30})
        navigate('/', {replace: true})
      } else {
        setErrorMsg(message || 'Invalid email or password')
        setShowSubmitError(true)
      }
    } catch {
      setErrorMsg('Something went wrong. Please try again.')
      setShowSubmitError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="tm-login">
      <div className="tm-login__brand">
        <div className="tm-login__brand-inner">
          <span className="tm-login__brand-emoji" aria-hidden="true">
            🍽️
          </span>
          <h1 className="tm-login__brand-title">Party Menu</h1>
          <p className="tm-login__brand-tagline">
            Sign in to browse dishes for your party.
          </p>
          <ul className="tm-login__brand-list">
            <li>Pick starters, mains, desserts &amp; sides</li>
            <li>Filter veg and non-veg options easily</li>
            <li>View ingredients before you order</li>
          </ul>
        </div>
      </div>

      <div className="tm-login__panel">
        <form className="tm-login__form" onSubmit={submitForm}>
          <div className="tm-login__form-head">
            <h2 className="tm-login__form-title">Welcome back</h2>
            <p className="tm-login__form-sub">
              Use your account email and password to continue.
            </p>
          </div>

          <div className="tm-login__field">
            <label className="tm-login__label" htmlFor="tm-login-email">
              Email
            </label>
            <input
              id="tm-login-email"
              type="email"
              className="tm-login__input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div className="tm-login__field">
            <label className="tm-login__label" htmlFor="tm-login-password">
              Password
            </label>
            <input
              id="tm-login-password"
              type="password"
              className="tm-login__input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {showSubmitError && <p className="tm-login__error">{errorMsg}</p>}

          <button type="submit" className="tm-login__submit">
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginForm
