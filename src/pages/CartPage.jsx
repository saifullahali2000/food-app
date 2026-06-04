import {Link} from 'react-router-dom'
import {useCart} from '../context/CartContext'
import {initialMenuDishes} from '../data/initialMenuData'

const CartPage = () => {
  const {cartIds, cartCount, removeFromCart} = useCart()
  const cartDishes = initialMenuDishes.filter(d => cartIds.includes(d.id))

  return (
    <div className="cart-page">
      <div className="page-head">
        <h1 className="page-head__title">Your cart</h1>
        <p className="page-head__sub">
          {cartCount} dish{cartCount !== 1 ? 'es' : ''} selected for your party
        </p>
      </div>

      {cartDishes.length === 0 ? (
        <div className="cart-page__empty">
          <p>Your cart is empty. Browse the menu and add dishes to your cart.</p>
          <Link to="/" className="btn-primary">
            Browse menu
          </Link>
        </div>
      ) : (
        <div className="cart-page__grid">
          {cartDishes.map(dish => (
            <article key={dish.id} className="cart-page__card">
              <img
                src={dish.image}
                alt={dish.name}
                className="cart-page__image"
                width={120}
                height={120}
                loading="lazy"
                decoding="async"
              />
              <div className="cart-page__details">
                <div className="cart-page__title-row">
                  <h2 className="cart-page__name">{dish.name}</h2>
                  <span
                    className={`diet-dot ${dish.isVeg ? 'diet-dot--veg' : 'diet-dot--nonveg'}`}
                  />
                </div>
                <p className="cart-page__desc">{dish.description}</p>
                <div className="cart-page__actions">
                  <button
                    type="button"
                    className="dish-action-btn dish-action-btn--remove"
                    onClick={() => removeFromCart(dish.id)}
                  >
                    Remove from cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {cartCount > 0 && (
        <footer className="cart-page__footer">
          <div className="cart-page__total">
            <span>Total dishes</span>
            <strong>{cartCount}</strong>
          </div>
          <button type="button" className="btn-primary btn-primary--wide">
            Continue
          </button>
        </footer>
      )}
    </div>
  )
}

export default CartPage
