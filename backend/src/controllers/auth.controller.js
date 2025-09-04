import userModel from "../models/user.model.js";
import foodPartnerModel from "../models/foodpartner.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// User registration controller
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if user already exists
    const isUserAlreadyExists = await userModel.findOne({ email });
    if (isUserAlreadyExists) {
      return res.status(400).json({ message: "User Already exists" });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = await userModel.create({
      fullName,
      email,
      password: hashedPassword,
    });

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Store token in cookie
    res.cookie("token", token);

    // Send success response
    return res.status(200).json({
      message: "User Created Successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: "Internal server error" });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({
    // check is user exist or not
    email,
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid email or password " });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password); // comparing the password

  if (!isPasswordValid) {
    return res.status(400).json({ message: "Invalid email or password " });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  }); // store the jwt

  res.cookie("token", token);

  res.status(200).json({
    // Send response
    message: "Login Successful",
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
    },
  });
};

const logoutUser = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Logout Successful" });
};

const registerFoodPartner = async (req, res) => {
  const { fullName, email, password } = req.body;

  const isFoodpPartnerExists = await foodPartnerModel.findOne({
    email,
  });

  if (isFoodpPartnerExists) {
    return res.status(400).json({ message: "Food partner already exisites" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const foodPartner = await foodPartnerModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);

  res.cookie("token", token);

  return res.status(200).json({
    message: "FoodPartner Created Successfully",
    user: {
      id: foodPartner._id,
      fullName: foodPartner.fullName,
      email: foodPartner.email,
    },
  });
};

const loginFoodPartner = async (req, res) => {
  const { email, password } = req.body;

  const foodPartner = await foodPartnerModel.findOne({
    email,
  });

  if (!foodPartner) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

  if (!isPasswordValid) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token);

  res.status(200).json({
    message: "Login Successful",
    user: {
      id: foodPartner._id,
      fullName: foodPartner.fullName,
      email: foodPartner.email,
    },
  });
};

const logoutFoodPartner = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Logout Successful" });
};

export {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
