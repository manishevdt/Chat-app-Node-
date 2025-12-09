import User from "../models/user.model.js";
import Message from "../models/message.model.js"
import cloudnary from "../lib/cloudinary.js"
import { getReceiverSocketId,io } from "../lib/socket.js";

export const getUsersForSidebar = async(req,res)=>{
    try {
        //we want to fetch every single user but not ourself
        const LoggedInUserId= req.user._id;
        //we have to find user which is notequal to id and we would not send password to clniet
        const filteredUsers = await User.find({_id:{$ne:LoggedInUserId}}).select("-password")
        res.status(200).json(filteredUsers)
    } catch (error) {
        console.log("Error in getUsersForSidebar:",error.message)
        res.status(500).json({error:"Internal server error"})
        
    }

}

export const getMessages = async(req,res)=>{
    try {
        //renaming of id to userTochat id
        const{id:userToChatId} = req.params

        //The currently authicated user
        const myId = req.user._id

        //Find all messages whether sender is me or recevier is me
     const messages =  await Message.find({$or:[
           { senderId:myId,recevierId:userToChatId }, //or vice versa
           {senderId:userToChatId,receiverId:myId}
         ]
      })
        res.status(200).json(messages)
    } catch (error) {
        console.log("Error in getMessages controller:",error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const sendMessage = async(req,res)=>{
    try { 
        //user will send text and images
        const {text,image} = req.body;
        const {id:receiverId} = req.params; //grab id form req.params and rename it as receiver id
        const senderId= req.user._id;
        
        //if user will send image then upload it to cloudnary
        let imageUrl;
        if(image){
            //image upload to cloudnary
            const uploadResponse = await cloudnary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }
  //NOW CREATING NEW MESSAGE
  const newMessage =  new Message({
    senderId,
    receiverId,
    text,
    image:imageUrl
  })
  //And saving newmessage to db
  await newMessage.save()
  

  //todo:realtime functionally gies here =>socketio
             const receiverSocketId = getReceiverSocketId(receiverId)
  if(receiverId){
    io.to(receiverSocketId).emit("newMessage",newMessage)
  }
  res.status(201).json(newMessage)
        
    } catch (error) {
        console.log("Error in sendMessage controller:",error.message);
        res.status(500).json({error:"Internal server error"})
    }
}