import FoodModel    from "../models/food.model.js";
import { uploadFile } from "../services/storage.service.js";
import { v4 as uuidv4 } from "uuid";


const createFood = async (req, res) => {
    try {
      
       const fileUploadResult = await uploadFile(req.file.buffer,uuidv4());
       const foodItem = await FoodModel.create({
        name:req.body.name,
        video:fileUploadResult.url,
        description:req.body.description,
        foodPartner:req.foodPartner._id
       })
       res.status(200).json({ message: "Food created successfully", foodItem });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export { createFood };