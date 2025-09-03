import userModel from "../models/user.model.js";
import bcrypt from bcryptjs
import jwt from "jsonwebtoken"


const register = async (req, res) => {
    try {
        // Registration logic here
        const {fullName,email,password} = req.body;

        const isUserAlreadyExists = await userModel.findOne({
            email
        })

        if(isUserAlreadyExists){  // check user cloud exisists
            return res.status(400).json({
                message:"User Already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await userModel.create({
            fullName,
            email,
            password:hashedPassword,
        })

        const token = jwt.sign({
            id:user._id,

        },"secret")

        res.cookie("token",token)

        return res.status(200).json({
            message:"User Created Successfully",
            user:{
                id:user._id,
                fullName:user.fullName,
                email:user.email
            }
        })

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}


export { register };