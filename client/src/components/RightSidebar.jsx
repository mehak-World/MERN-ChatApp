import {useContext} from 'react'
import assets from '../assets/assets'
import { logout } from "../utils";
import { useNavigate } from "react-router-dom";
import UserContext from '../context/UserContext';

const RightSidebar = ({selectedUser}) => {

   const { user, setUser } = useContext(UserContext);
   const navigate = useNavigate();

  return (
    <div className = "relative p-3 h-[100%] shadow-lg border border-gray-700 bg-black/10 w-full">
     <div className = "flex items-center justify-center">
      <div className = "p-[10%]">
       {selectedUser?.profilePic ? <img src = {selectedUser?.profilePic} className = "rounded-full w-[100px] h-[100px]"/> : <img className = "rounded-full w-[100px] h-[100px]" src = {assets.avatar_icon} /> }
        <p>{selectedUser?.fullName}</p>
        <p className = "text-sm text-gray-300">Hi everyone, I am using Quick Chat.</p>
      </div>
     </div>
     <hr />
     <p className = "text-sm p-2">Media</p>
     {/* Logout button */}
     <div className = "absolute bottom-2 w-full p-2">
      <button className = "w-[90%] rounded-full p-2" style={{background: "#9a0ff7"}} onClick = {() => logout(navigate, setUser)}>Logout</button>
     </div>
    </div>
  )
}

export default RightSidebar
