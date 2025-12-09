import { create } from 'zustand';
import { axiosInstance } from '../lib/axios.js';
import { toast } from "react-hot-toast"
import { io } from 'socket.io-client';

const BASE_URL ="http://localhost:5001"

// set is inital state
export const useAuthStore = create((set,get) => ({
    // we are checking user authicated are not
    authUser: null,
    // bunch of loading  states
    isSigningUp: false,
    isLoggingIng: false,
    isUpdatingProfile: false,
    onlineUsers:[],
    socket:null,

    // when page is refresh then we have to user is loging or not
    isCheckingAuth: true,


    // When user is checking thn we have to show loading spinner
    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/auth/check")
            console.log("CHECK AUTH RESPONSE:", res.data)
           set({ authUser: res.data })
           get().connectSocket()
        } catch (error) {
            console.log("Error in checkingAuth:", error)
            set({ authUser: null })
        } finally {
            set({ isCheckingAuth: false })
        }
    },
    //when user is click omsignup button then loaading... is shown otherwise not shown
    signup: async (data) => {
        set({ isSigningUp: true })
        try {
            const res = await axiosInstance.post("/auth/signup", data)
            set({ authUser: res.data })
            toast.success("Account created successfully")
            get().connectSocket()
        } catch (error) {
            toast.error(error.response.data.message)
        } finally {
            set({ isSigningUp: false })
        }
    },


    // logn function
    login: async (data) => {
        set({ isLoggingIng: true })
        try {
            const res = await axiosInstance.post("auth/login", data)
            set({ authUser: res.data });
            toast.success("Login succesfully")
            get().connectSocket()
        } catch (error) {
            toast.error(error.response.data.message)
        } finally {
            set({ isLoggingIng: false })
        }
    },
    // logout function
    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout")
            set({ authUser: null })
            toast.success("Logout successfully")
            get.disconnectSocket()

        } catch (error) {
            toast.error(error.response.data.message)
        }
    },

// UPdating profile
updateProfile:async(data)=>{
    set({isUpdatingProfile:true})
    try {
        const res = await axiosInstance.put("/auth/update-profile",data)
        set({authUser:res.data})
        toast.success("Profile updated successfully")
    } catch (error) {
        console.log("Error in update profile:",error);
        toast.error(error.response.data.message)
    }finally{
        set({isUpdatingProfile:false})
    }
},

connectSocket:()=>{
    const {authUser} = get()
    // if user is already connected then dont create socket again
    if(!authUser || get().socket?.connected) return;



 const socket = io(BASE_URL,{
    quert:{
        userId:authUser._id
    }
 })
 socket.connect()
 //AFTER WE CONNECT SET socket state  to socket value
 set({socket:socket})
//we are lisining this event as soon as we login we got hetonlineusers event we are geting data as userIds and updating array
 socket.on("getOnlineUsers",(userIds)=>{
    set({onlineUsers:userIds})
 })
},
disconnectSocket:()=>{
    // if user is connected then only it will disconnect
if(get().socket?.connected) get().socket.disconnect()
}

}))