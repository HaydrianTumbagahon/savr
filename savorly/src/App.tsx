import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import Categories from './pages/Categories'
import Home from './pages/Home'
import RecipeView from './pages/RecipeView'
import Saved from './pages/Saved'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="categories" element={<Categories />} />
          <Route path="recipes/:id" element={<RecipeView />} />
          <Route path="saved" element={<Saved />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
