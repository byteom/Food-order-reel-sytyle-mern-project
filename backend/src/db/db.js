import mongoose from "mongoose"


function connectDB(){
    mongoose.connect('mongodb://127.0.0.1:27017/mern-zomato')
    .then(()=>{
        console.log("mongodb connected")
    })
    .catch((err)=>{
        console.log("MongoDb Connection error:",err)
    })


}

export default connectDB