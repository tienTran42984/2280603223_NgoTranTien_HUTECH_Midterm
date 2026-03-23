import { promises as fs } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const filePath = join(__dirname, "../data/product.json")

export async function getAllProducts() {
    const data = await fs.readFile(filePath, "utf-8")
    return JSON.parse(data)
}

async function saveProducts(products) {
    await fs.writeFile(
        filePath,
        JSON.stringify(products, null, 2)
    )
}

export async function getProductById(id) {
    const products = await getAllProducts()
    const product = products.find(p => p.id === id)
    return product
}

export async function insertProduct(newProduct) {
    const products = await getAllProducts()
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const addedProduct = {
        id: newId,
        ...newProduct
    }

    products.push(addedProduct)
    await saveProducts(products)
    return addedProduct
}

export async function updateProduct(id, updatedData) {
    const products = await getAllProducts()
    const index = products.findIndex(p => p.id === Number(id))

    if (index === -1) return null

    products[index] = {
        ...products[index],
        ...updatedData
    }
    await saveProducts(products)
    return products[index]
}

export async function deleteProduct(id) {
    const products = await getAllProducts()
    const index = products.findIndex(p => p.id === Number(id))

    if (index === -1) return null

    const deletedProducts = products.splice(index, 1)[0]
    await saveProducts(products)
    return deletedProducts
}