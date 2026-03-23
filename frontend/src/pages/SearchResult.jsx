import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchProduct } from "../services/productService.js";

export function SearchResult() {
    const location = useLocation()
    const params = new URLSearchParams(location.search);
    const query = params.get("q");
    const [products, setProducts] = useState([]);
    useEffect(() => {
        async function fetchSearch() {
            if (!query) return;
            const data = await searchProduct(query);
            setProducts(data);
        }
        fetchSearch();
    }, [query]);

    function handleAdd(){
        navigate("/products/add")
    }
    
    return (
        <div className="container mt-4">
            <h1 className="mb-4">Search Products</h1>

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