import express from "express";
import {
    getMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie,
    searchMovies
} from "../controllers/movieController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
const router = express.Router();
// router.get("/", protect, getMovies);
router.get("/search", searchMovies);
router.get("/", getMovies);
router.get("/:id", getMovieById);
router.post("/", protect, authorize("admin"), createMovie);
router.put("/:id", protect, authorize("admin"), updateMovie);
router.delete("/:id", protect, authorize("admin"), deleteMovie);
export default router;