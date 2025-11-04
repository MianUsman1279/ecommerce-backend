import express from "express";
import {
    addProduct,
    deleteProduct,
    getProducts,
    updateProduct,
    getProductById
} from "../controllers/productController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
const router = express.Router();

router.get("/", getProducts);
router.post("/add-product", verifyToken, addProduct);
router.get("/:id", getProductById);
router.put("/update-product/:id", verifyToken, updateProduct);
router.delete("/delete-product/:id", verifyToken, deleteProduct); // ✅ use DELETE method

export default router;
