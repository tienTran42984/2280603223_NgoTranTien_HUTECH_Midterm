import express from "express";
import { getAllProductsController, getProductByIdController, updateProductController, deleteProductController, createProductController } from "../controllers/productController.js";
const router = express.Router();

// router.get("/", protect, getMovies);
router.get("/", getAllProductsController)
router.get("/:id", getProductByIdController)
router.post("/", createProductController)
router.put("/:id", updateProductController)
router.delete("/:id", deleteProductController)
export default router;