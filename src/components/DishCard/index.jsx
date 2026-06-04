import {memo} from 'react'
import {Link} from 'react-router-dom'

const detailPath = id => `/dish/${id}/ingredients`

function DishCard({dish, isSelected, onToggle, imageLoading = 'lazy'}) {
  return (
    <article className="dish-card">
      <Link
        to={detailPath(dish.id)}
        className="dish-card__overlay-link"
        aria-label={`View ${dish.name} — ingredients and details`}
      />

      <div className="dish-card__body">
        <div className="dish-card__content">
          <div className="dish-card__title-row">
            <h3 className="dish-card__title">{dish.name}</h3>
            <span
              className={`diet-dot ${dish.isVeg ? 'diet-dot--veg' : 'diet-dot--nonveg'}`}
              aria-label={dish.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
            />
          </div>

          <p className="dish-card__desc">{dish.description}</p>
        </div>

        <div className="dish-card__media">
          <img
            src={dish.image}
            alt=""
            className="dish-card__image"
            width={140}
            height={140}
            loading={imageLoading}
            decoding="async"
            draggable={false}
          />
          <button
            type="button"
            className={`dish-action-btn ${
              isSelected ? 'dish-action-btn--remove' : 'dish-action-btn--add'
            }`}
            onClick={e => {
              e.preventDefault()
              e.stopPropagation()
              onToggle(dish.id)
            }}
          >
            {isSelected ? 'Remove from cart' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default memo(DishCard)
