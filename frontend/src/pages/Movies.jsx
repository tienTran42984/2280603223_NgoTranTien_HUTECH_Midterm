import { useEffect, useState } from "react";
import { getMovies, deleteMovie } from "../services/movieService";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Header } from "../components/Header";
import { canEdit } from "../utils/permissions";
import { ROLES } from "../utils/permissions";

function Movies() {
    const [movies, setMovies] = useState([]);
    const [genre, setGenre] = useState("All");
    const [page, setPage] = useState(1);
    const limit = 2
    const filteredMovies = movies.filter(movie => genre === "All" ? true : movie.genre === genre);

    const totalPages = Math.ceil(filteredMovies.length / limit);
    const start = (page - 1) * limit;
    const paginatedMovies = filteredMovies.slice(start, start + limit);

    const fetchMovies = async () => {
        const res = await getMovies();
        setMovies(res.data);
    };

    useEffect(() => { fetchMovies(); }, []);

    const handleDelete = async (id) => {
        await deleteMovie(id);
        fetchMovies();
    };

    return (
        <div>
            <Navbar />

            <div className="container">

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="mb-0">Movie List</h2>
                    <Link to="/add" className="btn btn-primary">
                        + Add Movie
                    </Link>
                </div>

                <select
                    className="form-select w-auto mb-3"
                    style={{ minWidth: "150px" }}
                    onChange={(e) => setGenre(e.target.value)}>

                    <option value="All">All Genre</option>
                    <option value="Action">Action</option>
                    <option value="Drama">Drama</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                </select>

                <div className="row">
                    {paginatedMovies.map((movie) => (
                        <div className="col-md-4 mb-4" key={movie._id}>
                            <div className="card h-100 shadow-sm">

                                <Link to={`/movies/${movie._id}`}>
                                    <img src={movie.image} className="card-img-top" alt={movie.title}
                                        style={{ height: "300px", objectFit: "cover" }} />
                                </Link>

                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{movie.title}</h5>

                                    <p className="card-text text-muted">
                                        {movie.description}
                                    </p>

                                    <div className="mt-auto d-flex justify-content-between">
                                        {canEdit(ROLES.USER) && <Link to={`/edit/${movie._id}`} className="btn btn-warning btn-sm">
                                            Edit
                                        </Link>}

                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(movie._id)}>
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <nav className="mt-4">
                <ul className="pagination justify-content-center">
                    <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => setPage(page - 1)}>
                            Previous
                        </button>
                    </li>
                    {[...Array(totalPages)].map((_, index) => (
                        <li key={index} className={`page-item ${page === index + 1 ? "active" : ""}`}>
                            <button className="page-link" onClick={() => setPage(index + 1)}>
                                {index + 1}
                            </button>
                        </li>
                    ))}

                    <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => setPage(page + 1)}>
                            Next
                        </button>
                    </li>

                </ul>
            </nav>

            <Header />
        </div>
    );
}
export default Movies;