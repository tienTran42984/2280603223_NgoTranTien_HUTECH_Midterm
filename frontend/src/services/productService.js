import api from "../api/axios.js";

export async function getProducts(category) {
    let url = "/products";
    if (category) {
        url += `?category=${category}`;
    }
    const res = await api.get(url);
    return res.data;
}

export async function getProductById(id) {
    const res = await api.get(`/products/${id}`)
    return res.data
}

export async function searchProduct(query) {
    const res = await api.get(`/products?search=${query}`)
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