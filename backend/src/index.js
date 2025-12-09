import express from "express"
import authRoutes from "./routes/auth.route.js"
import cors from "cors";
import messageRoutes from "./routes/message.route.js"


import dotenv from "dotenv"
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser"
import { app,server } from "./lib/socket.js";

dotenv.config()

const PORT = process.env.PORT
app.use(cors({
  origin: "http://localhost:5173", //  frontend ka origin
  credentials: true
}));

//This allows you to extract json data outof body
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth",authRoutes)
app.use("/api/messages",messageRoutes)

server.listen(PORT,()=>{
    console.log(`Server is  listening on port:`+ PORT)
    connectDB()
})