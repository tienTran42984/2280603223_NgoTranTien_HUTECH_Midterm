import api from "../api/axios.js";

export async function getProducts() {
    const res = await api.get("/products")
    return res.data;
}

export async function getProductById(id) {
    const res = await api.get(`/products/${id}`)
    return res.data
}

export async function addProduct(data) {
    const res = await api.post("/products", data);
    return res.data;
}

export async function updateProduct(id, data) {
    const res = await api.put(`/products/${id}`, data);
    return res.data
}

export async function deleteProduct(id) {
    const res = await api.delete(`/products/${id}`)
    return res.data
}