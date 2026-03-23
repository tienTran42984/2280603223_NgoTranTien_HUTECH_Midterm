import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Movies from "./pages/Movies";
import AddMovie from "./pages/AddMovie";
import EditMovie from "./pages/EditMovie";
import SearchPage from "./pages/SearchPage";
import Navbar from "./components/Navbar";
import { MovieDetail } from "./pages/MovieDetail";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ProductList } from "./pages/ProductList";
import { ProductDetail } from "./pages/ProductDetail";
import { ProductAdd } from "./pages/ProductAdd";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <div className="container mt-3">
                  <Outlet />
                </div>
              </>
            </ProtectedRoute>
          }
        >
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/add" element={<AddMovie />} />
          <Route path="/edit/:id" element={<EditMovie />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products/add" element={<ProductAdd />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;