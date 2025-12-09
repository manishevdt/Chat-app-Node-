import express from  "express"
import { protectRoute } from "../middleware/auth.middleware.js"
import { getUsersForSidebar,getMessages ,sendMessage} from "../controllers/message.controller.js"

const router = express.Router()

// first user will login then only getUsersForSidebar will excute oyher wise not execute 
router.get("/users",protectRoute,getUsersForSidebar)
//Only those users are sending and receving message which are loged in
router.get("/:id",protectRoute,getMessages)
//only authicated users will sebd messages
router.post("/send/:id",protectRoute,sendMessage)

export default router