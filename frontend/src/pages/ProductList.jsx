import { useEffect, useState } from "react";
import { getProducts } from "../services/productService.js";
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";

export function ProductList() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null);
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()

    useEffect(() => {
        const category = searchParams.get("category")
        fetchProducts(category)
    }, [searchParams]);

    function handleView(id) {
        navigate(`/products/${id}`);
    }

    async function fetchProducts(category) {
        try {
            setLoading(true)
            let data;
            if (category) {
                data = await getProducts(category);
            } else {
                data = await getProducts();
            }
            setProducts(data);
        } catch (err) {
            setError("Failed to load products");
        } finally {
            setLoading(false);
        }
    }

    function handleAdd() {
        navigate("/products/add")
    }

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Product List</h1>

            <button className="btn btn-success" onClick={handleAdd}>
                Add Product
            </button>

            <div className="table-responsive">
                <table className="table table-hover table-striped align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="img-thumbnail"
                                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                    />
                                </td>
                                <td className="fw-bold">{product.name}</td>
                                <td>
                                    <span className="badge bg-secondary">{product.category}</span>
                                </td>
                                <td>${product.price}</td>
                                <td>
                                    <span className={`badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                                        {product.stock} in stock
                                    </span>
                                </td>

                                <td>
                                    <button className="btn btn-primary btn-sm"
                                        onClick={() => handleView(product.id)}>
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}