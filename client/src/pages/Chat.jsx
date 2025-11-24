import { useState, useContext, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import ChatContainer from "../components/ChatContainer";
import RightSidebar from "../components/RightSidebar";
import UserContext from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");
  const name = localStorage.getItem("name");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (localStorage.getItem("token") == null) {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    if (!user) {
      setUser({email, token, userId, name})
    }
  }, [user]);

  console.log(user)

  return (
    <div className="h-full flex items-center justify-center">
      <div
        className={`border border-2 border-gray-600 rounded-lg w-full md:w-[70%] h-[100%]  z-10 backdrop-blur-xl bg-white/10 text-white 
          grid 
          ${
            selectedUser
              ? "md:grid-cols-[1fr_2fr]" // Desktop with right sidebar
              : "md:grid-cols-[1fr_2fr]" // Desktop without right sidebar
          }   
          grid 
          ${
            selectedUser
              ? "lg:grid-cols-[1fr_2fr_1fr]" // Desktop with right sidebar
              : "md:grid-cols-[1fr_2fr]" // Desktop without right sidebar
          }`}
      >
        {/* ----- Sidebar (visible on mobile or desktop) ----- */}
        <div
          className={`${showSidebar ? "block" : "hidden"} md:block`} // always visible on desktop
        >
          <Sidebar
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            setShowSidebar={setShowSidebar}
          />
        </div>

        {/* ----- ChatContainer ----- */}
        <div
          className={`${showSidebar ? "hidden" : "block"} md:grid`} // hidden on mobile when sidebar is shown
        >
          <ChatContainer
            selectedUser={selectedUser}
            showSidebar={showSidebar}
            setShowSidebar={setShowSidebar}
          />
        </div>

        {/* ----- RightSidebar (only visible on large screens) ----- */}
        {selectedUser && (
          <div className="hidden lg:block">
            <RightSidebar selectedUser={selectedUser} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
