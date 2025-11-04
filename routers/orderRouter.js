import express from "express";
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 🟢 Public — User place order
router.post("/create", createOrder);

// 🔒 Admin Routes
router.get("/", verifyToken, getAllOrders);
router.get("/:id", verifyToken, getOrderById);
router.put("/update/:id", verifyToken, updateOrderStatus);
router.delete("/delete/:id", verifyToken, deleteOrder);

export default router;
