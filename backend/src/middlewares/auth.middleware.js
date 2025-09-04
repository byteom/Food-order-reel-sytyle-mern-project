import foodPartnerModel from "../models/foodpartner.model.js";
import jwt from "jsonwebtoken";

const verifyFoodPartner = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized - No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const foodPartner = await foodPartnerModel.findById(decoded.id);

    if (!foodPartner) {
      return res
        .status(401)
        .json({ message: "Unauthorized - Invalid food partner" });
    }

    req.foodPartner = foodPartner;
    next();
  } catch (error) {
    console.error("Error verifying food partner:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export { verifyFoodPartner };
