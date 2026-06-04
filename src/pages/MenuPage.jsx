import {useMemo, useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import DishCard from '../components/DishCard'
import {useCart} from '../context/CartContext'
import {CATEGORIES, initialMenuDishes} from '../data/initialMenuData'

const MenuPage = () => {
  const {cartIds, cartCount, toggleCart, isInCart} = useCart()
  const [dishes] = useState(initialMenuDishes)
  const [activeCategory, setActiveCategory] = useState('main')
  const [searchQuery, setSearchQuery] = useState('')
  const [dietFilter, setDietFilter] = useState(null)
  useEffect(() => {
    document.title = `Party Menu | ${cartCount} in cart`
  }, [cartCount])

  const categoryLabel =
    CATEGORIES.find(c => c.id === activeCategory)?.label ?? 'Dishes'

  const selectedInCategory = useMemo(
    () =>
      cartIds.filter(id =>
        dishes.some(d => d.id === id && d.category === activeCategory),
      ).length,
    [cartIds, dishes, activeCategory],
  )

  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      if (dish.category !== activeCategory) return false
      if (dietFilter === 'veg' && !dish.isVeg) return false
      if (dietFilter === 'nonveg' && dish.isVeg) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          dish.name.toLowerCase().includes(q) ||
          dish.description.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [dishes, activeCategory, dietFilter, searchQuery])

  const sortedFilteredDishes = useMemo(() => {
    return [...filteredDishes].sort((a, b) => a.name.localeCompare(b.name))
  }, [filteredDishes])

  const selectedCountInCategory = catId =>
    cartIds.filter(id =>
      dishes.some(d => d.id === id && d.category === catId),
    ).length

  return (
    <div className="menu-page">
      <div className="page-head">
        <h1 className="page-head__title">Browse menu</h1>
        <p className="page-head__sub">
          Search and add dishes to your party cart — selections are saved automatically.
        </p>
      </div>

      <header className="menu-toolbar">
        <div className="menu-search">
          <input
            type="search"
            className="menu-search__input"
            placeholder="Search dish for your party......"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          <span className="menu-search__icon" aria-hidden="true">
            🔍
          </span>
        </div>

        <div className="category-tabs" role="tablist">
          {CATEGORIES.map(cat => {
            const count = selectedCountInCategory(cat.id)
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`category-tab ${isActive ? 'category-tab--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label} {count}
              </button>
            )
          })}
        </div>
      </header>

      <div className="selection-bar">
        <span className="selection-bar__label">
          {categoryLabel}s Selected ({selectedInCategory})
        </span>
        <div className="selection-bar__filters">
          <button
            type="button"
            className={`diet-filter diet-filter--veg ${
              dietFilter === 'veg' ? 'diet-filter--active' : ''
            }`}
            aria-label="Show vegetarian only"
            onClick={() => setDietFilter(prev => (prev === 'veg' ? null : 'veg'))}
          >
            Veg
          </button>
          <button
            type="button"
            className={`diet-filter diet-filter--nonveg ${
              dietFilter === 'nonveg' ? 'diet-filter--active' : ''
            }`}
            aria-label="Show non-vegetarian only"
            onClick={() =>
              setDietFilter(prev => (prev === 'nonveg' ? null : 'nonveg'))
            }
          >
            Non-veg
          </button>
        </div>
      </div>

      <div className="menu-content">
        {sortedFilteredDishes.length === 0 ? (
          <p className="empty-menu">No dishes match your search or filters.</p>
        ) : (
          <div className="menu-dish-list">
            {sortedFilteredDishes.map((dish, index) => (
              <DishCard
                key={dish.id}
                dish={dish}
                isSelected={isInCart(dish.id)}
                onToggle={toggleCart}
                imageLoading={index < 8 ? 'eager' : 'lazy'}
              />
            ))}
          </div>
        )}
      </div>

      <div className="menu-page__bar">
        <span className="menu-page__bar-label">
          Total in cart ({cartCount})
        </span>
        <Link
          to="/cart"
          className={`btn-primary ${cartCount === 0 ? 'btn-primary--disabled' : ''}`}
          onClick={e => cartCount === 0 && e.preventDefault()}
        >
          View cart
        </Link>
      </div>
    </div>
  )
}

export default MenuPage
