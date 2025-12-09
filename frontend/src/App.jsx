import Navbar from "./components/Navbar"
import { Routes,Route } from "react-router-dom"
import SignUpPage from "./pages/SignUpPage"
import SettingsPage from "./pages/SettingsPage"
import ProfilePage from "./pages/ProfilePage"
import LoginPage from "./pages/LoginPage"
import HomePage from "./pages/HomePage"
import { Toaster } from "react-hot-toast"
import{ Loader } from "lucide-react"
import { Navigate } from "react-router-dom"
import { useAuthStore } from "./store/userAuthStore"
import { useEffect } from "react"
import { useThemeStore } from "./store/useThemeStore"



function App() {
   const {authUser,checkAuth,isCheckingAuth,onlineUsers}=useAuthStore()
console.log(onlineUsers)

 const {theme} =useThemeStore()
   useEffect(()=>{
    checkAuth()
   },[checkAuth])


   console.log({authUser})


     if (isCheckingAuth && !authUser)
    return(
    <div className="flex items-center justify-center h-screen">
      <Loader className="size-10 animate-spin"/>
   </div>
   )
 

  return (
    <div data-theme={theme}>
      <Navbar/>
      <Routes>
        {/* if user is authicated then only home page is shown otherwise login page is shown */}
       <Route path="/" element={authUser ?<HomePage/>:<Navigate to="/login"/>}/> 
       {/* if there is not authuser they wil see  home page */}
          <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
        <Route path="/login" element={ !authUser ?<LoginPage/>:<Navigate to="/"/>}/>
        <Route path="/settings" element={<SettingsPage/>}/>
        <Route path="/profile" element={authUser?<ProfilePage/>:<Navigate to="/login"/>}/>
      </Routes>
      <Toaster/>
     </div>   
  )
 
}

export default App
