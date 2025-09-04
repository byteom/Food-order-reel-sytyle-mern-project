import express from "express";
import { verifyFoodPartner } from "../middlewares/auth.middleware.js";
import { createFood } from "../controllers/food.controller.js";
import multer from "multer";
const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// Define food-related routes here
router.post("/", verifyFoodPartner, upload.single("video"), createFood);

export default router;
