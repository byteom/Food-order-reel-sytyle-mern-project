import mongoose  from "mongoose";

const foodPartnerSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
    },
    
})

const foodPartnerModel = mongoose.model("FoodPartner", foodPartnerSchema);

export default foodPartnerModel;
