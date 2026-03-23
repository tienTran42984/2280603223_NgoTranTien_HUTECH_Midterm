import { useEffect, useState } from "react";
import { getMovieById, updateMovie } from "../services/movieService";
import { useParams, useNavigate } from "react-router-dom";

function EditMovie() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: "", description: "" });

    useEffect(() => {
        const fetchMovie = async () => {
            const res = await getMovieById(id);
            setForm(res.data);
        };
        fetchMovie();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateMovie(id, form);
        navigate("/movies");
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "600px" }}>
            <div className="card shadow-sm">
                <div className="card-body">
                    <h2 className="mb-4 text-center">🎬 Edit Movie</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Movie Title</label>
                            <input type="text" className="form-control" value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea className="form-control" rows="4" value={form.description}
                                onChange={(e) =>
                                    setForm({ ...form, description: e.target.value })
                                }
                            ></textarea>
                        </div>

                        <div className="d-flex justify-content-between">
                            <button type="submit" className="btn btn-success">
                                Update Movie
                            </button>

                            <button type="button" className="btn btn-secondary" onClick={() => window.history.back()}>
                                Cancel
                            </button>
                        </div>

                    </form>

                </div>
            </div>

        </div>
    );
}

export default EditMovie;