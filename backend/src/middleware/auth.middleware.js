import jwt from "jsonwebtoken"
import User from "../models/user.model.js"


export const protectRoute = async(req,res,next)=>{
    try {
        const token =req.cookies.jwt

        if(!token){
            return res.status(401).json({message:"Unauthrized-no token Provided"})
        }
     // when token is geneated then we have to decode it
     const decoded = jwt.verify(token,process.env.JWT_SECRET)
     if(!decoded){
        return res.status(401).json({message:"Unauthrized-Invalid Token"})
     }
     
    //we have to find userid form decoded but not password is send back to clinet
     const user = await User.findById(decoded.userId).select("-password")

     //if user is not found
     if(!user){
        return res.status(401).json({message:"User is not found"})
     }
    // means user is authcated
    req.user = user
    //next() means calling next function
    next()
    } catch (error) {
       console.log("Error in proctedRout middleware:", error.message)
       res.status(500).json({message:"Internal server error"})
    }
}