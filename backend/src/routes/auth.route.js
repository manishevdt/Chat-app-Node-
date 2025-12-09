import express from "express"
import { login, logout, signup,updateProfile,checkAuth
    
 } from "../controllers/auth.controller.js"
import { protectRoute } from "../middleware/auth.middleware.js"
const router = express.Router()

router.post("/signup",signup)

router.post("/login",login)

router.post("/logout",logout)

// first we check user is auth or logedin then only next updateProfile will call
router.put("/update-profile",protectRoute,updateProfile)

//this route is for user is authicated or not if user is authicated then only checkauth is called otherwise not called
router.get("/check",protectRoute,checkAuth)

export default router;