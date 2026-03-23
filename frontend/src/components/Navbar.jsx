import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
// import { searchMovies } from "../services/movieService";
import { searchProduct } from "../services/productService.js";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    //Debounce Search
    useEffect(() => {
        const delay = setTimeout(async () => {
            if (!query.trim()) {
                setResults([]);
                return;
            }
            try {
                const data = await searchProduct(query);
                setResults(data.slice(0, 5));
            } catch (err) {
                console.error(err);

            }
        }, 400);

        return () => clearTimeout(delay);
    }, [query]);

    // Submit search
    const handleSearch = (e) => {
        e.preventDefault();

        if (!query.trim()) return;

        navigate(`/search?q=${query}`, {
            state: { from: location.pathname },
        });

        setResults([]);
    };

    // Clear search
    const handleClear = () => {
        setQuery("");
        setResults([]);

        if (location.pathname === "/search") {
            const from = location.state?.from || "/movies";
            navigate(from);
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/products">Shopeẹ</Link>

                <div className="navbar-item dropdown">
                    <button className="nav-link dropdown-toggle btn btn-link text-light" data-bs-toggle="dropdown">
                        Category
                    </button>

                    <ul className="dropdown-menu">
                        <li>
                            <button className="dropdown-item"
                                onClick={() => navigate("/products")}>
                                All
                            </button>
                        </li>

                        <li>
                            <button className="dropdown-item"
                                onClick={() => navigate("/products?category=Laptop")}>
                                Laptop
                            </button>
                        </li>

                        <li>
                            <button className="dropdown-item"
                                onClick={() => navigate("/products?category=Phone")}>
                                Phone
                            </button>
                        </li>

                        <li>
                            <button className="dropdown-item"
                                onClick={() => navigate("/products?category=Tablet")}>
                                Tablet
                            </button>
                        </li>

                    </ul>
                </div>

                <div className="position-relative">
                    <form className="d-flex me-3" onSubmit={handleSearch}>
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search products..."
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                if (e.target.value === "") {
                                    handleClear();
                                }
                            }}
                        />
                    </form>

                    {/* DROPDOWN */}
                    {results.length > 0 && (
                        <div className="position-absolute bg-white w-100 shadow rounded z-3">
                            {results.map((product) => (
                                <div
                                    key={product.id}
                                    className="p-2 border-bottom"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => {
                                        navigate(`/products/${product.id}`);
                                        setResults([]);
                                        setQuery("");
                                    }}
                                >
                                    {product.name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <button className="btn btn-outline-light" onClick={logout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}
export default Navbar;