import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.post("/register-food-partner", registerFoodPartner);
router.post("/login-food-partner", loginFoodPartner);
router.get("/logout-food-partner", logoutFoodPartner);

export default router;
