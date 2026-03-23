import e from "express";
import { getAllProductsService, createProductService, getProductByIdService, updateProductService, deleteProductService } from "../services/productService.js";

export async function getAllProductsController(req, res) {
    try {
        let products = await getAllProductsService()
        const { search, category } = req.query
        if (search) {
            products = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
        }

        if (category) {
            products = products.filter(p => p.category.toLowerCase() === category.toLowerCase())
        }

        res.status(200).json(products)
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch products" })
    }

}

export async function getProductByIdController(req, res) {
    try {
        const id = parseInt(req.params.id)
        const product = await getProductByIdService(id)
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Failed to fetch product" });
    }
}

export async function createProductController(req, res) {
    try {
        const newProduct = await createProductService(req.body);
        res.status(201).json(newProduct)
    } catch (error) {
        console.log(error)
        res.status(400).json({ message: error.message })

    }
}

export async function updateProductController(req, res) {
    try {
        const id = parseInt(req.params.id);
        const updated = await updateProductService(id, req.body)
        if (!updated) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(201).json(updated)
    } catch (err) {
        console.log(err)
        res.status(400).json({ message: "Failed to update product" })
    }
}

export async function deleteProductController(req, res) {
    try {
        const id = req.params.id
        console.log(id)
        const deleted = await deleteProductService(id)
        if (!deleted) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product deleted successfully" })
    } catch (err) {
        res.status(500).json({ message: "Failed to delete products" })
    }
}