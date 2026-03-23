import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ProductList } from "./pages/ProductList";
import { ProductDetail } from "./pages/ProductDetail";
import { ProductAdd } from "./pages/ProductAdd";
import { SearchResult } from "./pages/SearchResult";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/products" element={<ProductList />} />
        <Route path="/search" element={<SearchResult />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/products/add" element={<ProductAdd />} />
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
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;