import cloudinary from "../lib/cloudinary.js"
import { generateToken } from "../lib/utils.js"
import User from "../models/user.model.js"
import bcrypt from "bcryptjs"

export const signup= async (req,res)=>{
const{fullname,email,password} = req.body
 try{
    // check if all the fields are correctly work
    if(!fullname || !email || !password){
        return res.status(400).json({message:"All fields  are required"})
    }
    // check if length of password is less than 6
    if(password.length<6)
    {
        return res.status(400).json({message:"Password must be at least 6 characters"})
    }
  //check if user exist by finding email
    const user = await User.findOne({email})
    if(user) return res.status(400).json({message:"Email already exists"})
   // now hashing of password
     const salt = await bcrypt.genSalt(10)
     const hashedPassword = await bcrypt.hash(password,salt)   
   //Now creating new user
     const newUser = new User({
        fullname,
        email,
        password:hashedPassword
     })
   //Now save this user to DB
     if(newUser){
        //generate jwt token here import form utiles.js 
        generateToken(newUser._id,res)
        await newUser.save();
        res.status(201).json({
            _id:newUser._id,
            fullname:newUser.fullname,
            email:newUser.email,
            profilePic:newUser.profilePic
        })
  }else{
        res.status(400).json({message:"Invalid user data"})
     }
    }catch(error){
              console.log("Error in signup controller",error.message)
              res.status(500).json({message:"Internal Server error"})
   }
}




export const login=async(req,res)=>{
     const {email ,password}=req.body // from body emailand password are extracted
  
     try {
        //check if usr exist db or not
        const user = await User.findOne({email})

        //if user not found
        if(!user){
            return res.status(400).json({message:"Invalid credentials"})
          }

         //if email exists then check password is crrect
         const isPasswordCorrect= await bcrypt.compare(password,user.password) 
         //if password is false
         if(!isPasswordCorrect){
            return res.status(400).json ({message:"Invalid credentials"})
         }
         //if password is write then generate token
         generateToken(user._id,res)

         res.status(200).json({
            _id:user._id,
            fullname:user.fullname,
            email:user.email,
            profilePic:user.profilePic
         })
        
    } catch (error) {
        console.log("Error in login controller",error.message)
        res.status(500).json({message:"Internal Server error"})
    }
}

//Logout controller
export const logout=(req,res)=>{
try {
    // inlogout we just clear cookies
    res.cookie("jwt","",{maxAge:0})
    res.status(200).json({message:"Logged out successfully"})
} catch (error) {
    console.log("Error in logout controller",error.message)
    res.status(500).json({message:"Internal server error"})
}
    }


export const updateProfile =async(req,res)=> {
    try {
        //when user prfile update they needto send us
        const {profilePic}=req.body
        const userId = req.user._id

        if(!profilePic){
            return res.status(400).json({message:"Profile pic is required"})
        }
            //Now profile pic is uplaoded to cloudnary
      const uploadResponse=   await cloudinary.uploader.upload(profilePic)
      //Now upload profile pic form database
      const updatedUser = await User.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},{new:true})

      res.status(200).json(updatedUser)
    } catch(error) 
     {
        console.log("error in updated profile:",error)
        res.status(500).json({message:"Internal server error"})
    }
}


export const checkAuth =(req,res)=>{
    try {
        res.status(200).json(req.user)
    } catch (error) {
        console.log("Error in checkAuth controller",error.message)
        res.status(500).json({message:"Internal server Error"})
        
    }
}