import {Server} from "socket.io";
import http from "http"
import express from "express"

const app = express()
const server = http.createServer(app)

const io = new Server(server,{
    cors:{
        origin:["http://localhost:5173"],
    }
})

export function getReceiverSocketId(userId){
    return userSocketMap[userId]
}
// used to store online users
const userSocketMap = {}
// lets listen incoming connection
io.on("connection",(socket)=>{
    console.log("A user Connected",socket.id);

    const userId= socket.handshake.query.userId
    // if userid exist then update usermap
 if(userId) userSocketMap[userId]= socket.id

 //io.emit() is used to end event to all the connected clients
 io.emit("getOnlineUsers",Object.keys(userSocketMap))

    socket.on("disconnected",()=>{
        console.log("A user disconnected",socket.id)
        // deleting user socket key
        delete userSocketMap[userId]
    })
})

export {io,app,server}