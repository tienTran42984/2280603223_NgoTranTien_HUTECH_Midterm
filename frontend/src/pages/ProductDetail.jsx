// src/pages/ProductDetail.jsx

import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { deleteProduct, getProductById, updateProduct } from "../services/productService.js";

export function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        fetchProduct()
    }, [id])

    function handleChange(field, value) {
        setProduct(prev => ({
            ...prev,
            [field]: value
        }))
    }

    async function fetchProduct() {
        try {
            const data = await getProductById(id)
            setProduct(data)
        } catch (err) {
            setError("Product not found");
        } finally {
            setLoading(false)
        }
    }

    async function handleUpdate() {
        try {
            await updateProduct(product.id, product)
            alert("Product updated!")
            navigate("/products")
        } catch (error) {
            alert("Update failed")
        }
    }

    async function handleDelete() {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            await deleteProduct(product.id)
            alert("Product deleted!")
            navigate("/products")
        } catch (error) {
            alert("Delete failed")
        }
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>

    return (
        <div className="container-fluid py-5 bg-light min-vh-100">
            <div className="container">
                <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                    <div className="row g-0">

                        <div className="col-lg-5 bg-dark d-flex align-items-center justify-content-center p-4">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="img-fluid rounded-3 shadow"
                                style={{ maxHeight: "400px", objectFit: "cover" }}
                            />
                        </div>

                        <div className="col-lg-7 p-5 bg-white">
                            <nav aria-label="breadcrumb" className="mb-3">
                                <ol className="breadcrumb small">
                                    <li className="breadcrumb-item text-primary fw-bold text-uppercase">{product.category}</li>
                                    <li className="breadcrumb-item active">New Arrival</li>
                                </ol>
                            </nav>

                            <h1 className="display-5 fw-bold mb-3">
                                <input type="text" className="form-control"
                                    value={product.name}
                                    onChange={(e) =>
                                        handleChange("name", e.target.value)
                                    }
                                />
                            </h1>

                            <div className="d-flex align-items-center mb-4">
                                <input type="number" className="form-control"
                                    value={product.price}
                                    onChange={(e) =>
                                        handleChange("price", e.target.value)
                                    }
                                />
                                <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2">
                                    Free Shipping
                                </span>
                            </div>

                            <p className="text-muted mb-4 fs-5">
                                Experience peak performance with the latest {product.name}.
                                Designed for professionals who demand power and portability in one sleek package.
                            </p>

                            <hr className="my-4 text-muted" />

                            <div className="row g-3 mb-4">
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-uppercase text-muted mb-1">
                                        <i className="bi bi-box-seam me-1"></i> Stock Availability
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white text-muted">
                                            <i className="bi bi-hash"></i>
                                        </span>
                                        <input type="number" className="form-control border-start-0 ps-0"
                                            placeholder="0"
                                            value={product.stock}
                                            onChange={(e) => handleChange("stock", e.target.value)}
                                        />
                                        <span className={`input-group-text bg-opacity-10 border-0 ${product.stock > 0 ? 'bg-success text-success' : 'bg-danger text-danger'}`}>
                                            {product.stock > 0 ? 'In Stock' : 'Alert'}
                                        </span>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-uppercase text-muted mb-1">
                                        <i className="bi bi-tag me-1"></i> Category
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white text-muted">
                                            <i className="bi bi-folder2-open"></i>
                                        </span>
                                        <input type="text" className="form-control border-start-0 ps-0"
                                            placeholder="e.g. Electronics"
                                            value={product.category}
                                            onChange={(e) => handleChange("category", e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>


                            <div className="d-grid d-md-flex gap-3">
                                <button className="btn btn-primary btn-lg px-5 py-3 fw-bold" onClick={handleUpdate}>
                                    Save
                                </button>
                                <button className="btn btn-outline-dark btn-lg px-4 py-3" onClick={handleDelete}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}