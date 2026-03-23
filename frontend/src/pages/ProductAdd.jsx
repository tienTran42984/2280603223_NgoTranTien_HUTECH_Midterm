import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { addProduct} from "../services/productService.js";

export function ProductAdd() {
    const navigate = useNavigate();
    const [form, setForm] =
        useState({
            name: "",
            category: "",
            price: "",
            image: "",
            stock: ""
        });

    const [loading, setLoading] = useState(false);
    function handleChange(field, value) {
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            setLoading(true);
            await addProduct({
                ...form,
                price: Number(form.price),
                stock: Number(form.stock)
            });

            alert("Product added!");
            navigate("/products");
        } catch (error) {
            alert("Failed to add product");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">
                Add Product
            </h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Name</label>
                    <input className="form-control" value={form.name}
                        onChange={(e) =>
                            handleChange("name", e.target.value)
                        }
                    />
                </div>

                <div className="mb-3">
                    <label>Category</label>
                    <input className="form-control" value={form.category}
                        onChange={(e) =>
                            handleChange("category", e.target.value)
                        }
                    />
                </div>

                <div className="mb-3">
                    <label>Price</label>
                    <input type="number" className="form-control"
                        value={form.price}
                        onChange={(e) =>
                            handleChange("price", e.target.value)
                        }
                    />
                </div>

                <div className="mb-3">
                    <label>Image URL</label>
                    <input
                        className="form-control"
                        value={form.image}
                        onChange={(e) =>
                            handleChange("image", e.target.value)
                        }
                    />
                </div>

                <div className="mb-3">
                    <label>Stock</label>
                    <input type="number" className="form-control"
                        value={form.stock}
                        onChange={(e) =>
                            handleChange("stock", e.target.value)
                        }
                    />
                </div>

                <button className="btn btn-success" type="submit" disabled={loading}>
                    Add Product
                </button>
            </form>
        </div>
    );
}