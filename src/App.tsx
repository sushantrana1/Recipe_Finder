import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <div className="min-h-screen bg-[#fffdf8] text-gray-900">
        <Navbar />

        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* Recipes */}
          <Route
            path="/recipes"
            element={<Recipes />}
          />

          {/* Recipe Details */}
          <Route
            path="/recipe/:id"
            element={<RecipeDetails />}
          />

          {/* Favorites */}
          <Route
            path="/favorites"
            element={<Favorites />}
          />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;