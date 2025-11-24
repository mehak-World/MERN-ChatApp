import {Routes, Route} from "react-router-dom"
import Login from './pages/Login'
import Chat from './pages/Chat'
import Profile from './pages/Profile'
import assets from "./assets/assets.js"

const App = () => {
  return (
    <div className = "bg-center min-h-screen bg-cover -z-10" style = {{backgroundImage: `url(${assets.bgImage})`, height: "100vh", backgroundPosition: "center", backgroundSize: "cover"}}>
      <Routes>
        <Route path = "/login" element = {<Login />} />
        <Route path = "/" element = {<Chat />} />
        <Route path = "/profile" element = {<Profile />} />
      </Routes>
    </div>
  )
}

export default App
