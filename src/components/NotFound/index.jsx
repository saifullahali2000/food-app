import { Link } from 'react-router-dom'
import './index.css'

const NotFound = () => {
  return (
    <div className="tm-not-found">
      <div className="tm-not-found__card">
        <p className="tm-not-found__code">404</p>
        <h1 className="tm-not-found__title">Page not found</h1>
        <p className="tm-not-found__text">
          The page you are looking for does not exist or was moved.
        </p>
        <Link to="/" className="tm-not-found__link">
          Back to dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFound
