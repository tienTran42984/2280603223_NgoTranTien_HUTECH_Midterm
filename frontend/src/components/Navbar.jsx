import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { searchMovies } from "../services/movieService";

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
                const { data } = await searchMovies(query);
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
                <Link className="navbar-brand" to="/movies">MovieApp</Link>
                <div className="navbar-nav">
                    <Link className="nav-link" to="/movies">
                        Genre
                    </Link>
                </div>

                <div className="position-relative">
                    <form className="d-flex me-3" onSubmit={handleSearch}>
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search movies..."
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
                            {results.map((movie) => (
                                <div
                                    key={movie._id}
                                    className="p-2 border-bottom"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => {
                                        navigate(`/movies/${movie._id}`);
                                        setResults([]);
                                        setQuery("");
                                    }}
                                >
                                    {movie.title}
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