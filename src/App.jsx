import {Routes, Route} from 'react-router-dom'
import {CartProvider} from './context/CartContext'
import LoginForm from './components/LoginForm'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'
import FoodAppLayout from './layouts/FoodAppLayout'
import MenuPage from './pages/MenuPage'
import CartPage from './pages/CartPage'
import IngredientPage from './pages/IngredientPage'
import './App.css'

const App = () => (
  <CartProvider>
    <Routes>
      <Route path="/login" element={<LoginForm />} />

      <Route
        element={
          <ProtectedRoute>
            <FoodAppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<MenuPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/dish/:id/ingredients" element={<IngredientPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </CartProvider>
)

export default App
