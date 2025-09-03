//create server
import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"


dotenv.config()
const app = express()
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


export default app
