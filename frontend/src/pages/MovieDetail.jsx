import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../services/movieService";
import Navbar from "../components/Navbar";

export function MovieDetail() {
    const { id } = useParams();
    const [movie, setMovie] = useState({});

    useEffect(() => {
        getMovieById(id).then(res => {
            setMovie(res.data);
        });
    }, [id]);

    return (
        <div>
            <Navbar />
            <div className="container mt-4">
                <div className="card shadow">
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-4 text-center">
                                {movie.image ? (
                                    <img src={movie.image} alt={movie.title} className="img-fluid rounded" style={{ maxHeight: "400px" }}/>

                                ) : (
                                    <div className="text-muted">
                                        No image available
                                    </div>
                                )}
                            </div>
                            {/* Movie Info */}
                            <div className="col-md-8">
                                <h2 className="mb-3">{movie.title}</h2>
                                <p className="text-muted">{movie.description}</p>
                                <hr />
                                <p>
                                    <strong>Genre:</strong> {movie.genre}
                                </p>
                                <p>
                                    <strong>Release Year:</strong> {movie.releaseYear}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
