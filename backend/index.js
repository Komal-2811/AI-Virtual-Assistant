import express from "express"
import dotenv from "dotenv"
dotenv.config();
import connectDb from "./config/db.js";
import authRouter from "./routes/authroutes.js";
import cookieParser from "cookie-parser";
import cors from "cors"
import userRouter from "./routes/userroutes.js";
import geminiResponse from "./gemini.js";


const app=express();
app.use(cors({
    origin:"https://ai-virtual-assistant-1mjf.onrender.com",
    credentials:true
}))
const port=process.env.PORT||5000;
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)

//for current user
app.use("/api/user",userRouter)



app.listen(port,()=>{
    connectDb()
    console.log("server started")
})
