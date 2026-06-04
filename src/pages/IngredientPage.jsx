import {useParams, useNavigate, Link} from 'react-router-dom'
import {useCart} from '../context/CartContext'
import {initialMenuDishes} from '../data/initialMenuData'

const IngredientPage = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const {isInCart, toggleCart} = useCart()
  const dish = initialMenuDishes.find(d => String(d.id) === id)

  if (!dish) {
    return (
      <div className="ingredient-page">
        <header className="ingredient-header">
          <button
            type="button"
            className="ingredient-header__back"
            onClick={() => navigate('/')}
            aria-label="Go back"
          >
            ←
          </button>
          <h1 className="ingredient-header__title">Ingredient list</h1>
        </header>
        <p className="empty-menu">Dish not found.</p>
        <Link to="/" className="dish-card__ingredient-link ingredient-page__back-link">
          Back to menu
        </Link>
      </div>
    )
  }

  const inCart = isInCart(dish.id)

  return (
    <div className="ingredient-page">
      <p className="ingredient-page__trial">Summary - Trial Journey</p>
      <header className="ingredient-header">
        <button
          type="button"
          className="ingredient-header__back"
          onClick={() => navigate('/')}
          aria-label="Go back to menu"
        >
          ←
        </button>
        <h1 className="ingredient-header__title">Ingredient list</h1>
        <button
          type="button"
          className={`dish-action-btn ${inCart ? 'dish-action-btn--remove' : 'dish-action-btn--add'}`}
          onClick={() => toggleCart(dish.id)}
        >
          {inCart ? 'Remove from cart' : 'Add to cart'}
        </button>
      </header>

      <div className="ingredient-summary">
        <div className="ingredient-summary__text">
          <h2 className="ingredient-summary__dish-title">{dish.name}</h2>
          <p className="ingredient-summary__desc">{dish.fullDescription}</p>
        </div>
        <img
          src={dish.image}
          alt=""
          className="ingredient-summary__art"
          width={160}
          height={160}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      <section className="ingredient-list-section">
        <h2 className="ingredient-list-section__heading">Ingredients</h2>
        <p className="ingredient-list-section__sub">{dish.servings}</p>
        <ul className="ingredient-list">
          {dish.ingredients.map(item => (
            <li key={item.name} className="ingredient-row">
              <span className="ingredient-row__name">{item.name}</span>
              <span className="ingredient-row__qty">{item.quantity}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="ingredient-page__footer">
        <Link to="/cart" className="btn-primary">
          Go to cart
        </Link>
      </div>
    </div>
  )
}

export default IngredientPage
