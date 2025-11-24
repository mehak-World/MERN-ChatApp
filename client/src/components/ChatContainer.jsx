import assets from "../assets/assets";
import { useState, useContext, useRef, useEffect } from "react";
import UserContext from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";

const ChatContainer = ({ selectedUser, showSidebar, setShowSidebar }) => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");

  const backend_url = import.meta.env.VITE_BACKEND_URL;

  const socket = useRef(null);
  const bottomRef = useRef(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user]);

  // Socket Setup
  useEffect(() => {
    socket.current = io(backend_url);

    socket.current.emit("join", user?.userId);

    socket.current.on("newMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.current.disconnect();
    };
  }, []);

  // Fetch chat history
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedUser?._id) return;

      const res = await axios.get(
        `${backend_url}/messages/${user?.userId}/${selectedUser._id}`
      );
      if (res) setMessages(res.data);
    };

    fetchMessages();
  }, [user, selectedUser]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send message
  const sendMsg = () => {
    if (!msg.trim()) return;

    const msgToSend = {
      content: msg,
      senderId: user?.userId,
      receiverId: selectedUser._id,
      timestamp: new Date().toISOString(),
    };

    socket.current.emit("sendMessage", msgToSend);

    setMessages((prev) => [...prev, msgToSend]);
    setMsg("");
  };

  // ------------------ UI -----------------------
  if (!selectedUser) {
    return (
      <div className="flex justify-center items-center gap-3 backdrop-blur-lg h-full">
        <div className="text-center">
          <img src={assets.logo_icon} className="w-[80px] h-[80px] mx-auto" />
          <h2>Chat anytime, anywhere</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[100vh] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <img
            src={selectedUser.profilePic || assets.avatar_icon}
            className="w-[35px] h-[35px] rounded-full"
          />
          <p className="font-medium text-sm">{selectedUser.name}</p>
        </div>

        <div className="md:block hidden">
          <img src={assets.help_icon} className="w-[20px] h-[20px]" />
        </div>

        <div className="block md:hidden" onClick={() => setShowSidebar(true)}>
          <img src={assets.arrow_icon} className="w-[20px] h-[20px]" />
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 chat-scrollbar
             ">
        {messages.map((m, index) => {
          const isMe = m.senderId === user.userId;

          return (
            <div
              key={index}
              className={`mb-4 flex flex-col ${
                isMe ? "items-end" : "items-start"
              }`}
            >
              {/* Message bubble */}
              <div
                className={`max-w-[70%] p-3 rounded-xl text-sm text-white ${
                  isMe
                    ? "bg-purple-600 rounded-br-none"
                    : "bg-gray-700 rounded-bl-none"
                }`}
              >
                {m.content}
              </div>

              {/* Timestamp */}
              <span className="text-[10px] text-gray-400 mt-1">
                {new Date(m.timestamp || Date.now()).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          );
        })}

        <div ref={bottomRef}></div>
      </div>

      {/* Input Area */}
      <div className="p-3 flex items-center gap-2">
        <div className="flex items-center bg-gray-600/40 rounded-full w-full p-2">
          <input
            placeholder="Send a message"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="bg-transparent outline-none text-sm w-full px-2 text-white"
          />

          <img src={assets.gallery_icon} className="w-[20px]" />
        </div>

        <img
          onClick={sendMsg}
          src={assets.send_button}
          className="w-[35px] h-[35px] cursor-pointer"
        />
      </div>
    </div>
  );
};

export default ChatContainer;
