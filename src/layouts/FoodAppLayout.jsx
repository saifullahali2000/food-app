import {Link, Outlet, useNavigate, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import {useCart} from '../context/CartContext'

const FoodAppLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const {cartCount} = useCart()

  const handleLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const isActive = path =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path)

  return (
    <div className="desktop-app">
      <header className="app-header">
        <Link to="/" className="app-header__brand">
          <span className="app-header__logo" aria-hidden="true">
            🍽️
          </span>
          <span className="app-header__title">Party Menu</span>
        </Link>

        <nav className="app-header__nav" aria-label="Main navigation">
          <Link
            to="/"
            className={`app-header__link ${isActive('/') ? 'app-header__link--active' : ''}`}
          >
            Menu
          </Link>
          <Link
            to="/cart"
            className={`app-header__link app-header__link--cart ${isActive('/cart') ? 'app-header__link--active' : ''}`}
          >
            Cart
            {cartCount > 0 && (
              <span className="app-header__badge">{cartCount}</span>
            )}
          </Link>
        </nav>

        <button type="button" className="app-header__logout" onClick={handleLogout}>
          Log out
        </button>
      </header>

      <div className="desktop-app__body desktop-app__body--full">
        <main className="desktop-app__main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default FoodAppLayout
