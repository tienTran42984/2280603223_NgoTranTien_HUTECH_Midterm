import { getAllProducts, getProductById, updateProduct, deleteProduct, insertProduct } from "../repository/productRepository.js";

export async function getAllProductsService() {
    return await getAllProducts();
}

export async function getProductByIdService(id) {
    const product = getProductById(id)
    return product
}

export async function createProductService(data) {
    if (!data.name || !data.category || !data.price || !data.image || data.stock === undefined) {
        throw new Error("Missing fields")
    }

    if (data.price <= 0) throw new Error("Invalid price")

    if (data.stock < 0) throw new Error("Invalid stock")

    return insertProduct(data)
}
export async function updateProductService(id, data) {
    if (!data.name || !data.category || !data.price || !data.image || data.stock === undefined) {
        throw new Error("Missing fields")
    }

    if (data.price <= 0) throw new Error("Invalid price")

    if (data.stock < 0) throw new Error("Invalid stock")

    return await updateProduct(id, data);
}

export async function deleteProductService(id){
    const deleted = await deleteProduct(id)
    return deleted
}