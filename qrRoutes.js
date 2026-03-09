import express from "express";
import protect from "../middleware/authMiddleware.js";
import { createQR, getUserQR, redirectQR } from "../controllers/qrController.js";

const router = express.Router();

router.post("/create", protect, createQR);

router.get("/dashboard", protect, getUserQR);

router.get("/r/:id", redirectQR);

export default router;