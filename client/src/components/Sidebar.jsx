import { useState, useEffect, useContext } from "react";
import assets from "../assets/assets";
import axios from "axios";
import UserContext from "../context/UserContext";
import { Link } from "react-router-dom";
import { logout } from "../utils";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ selectedUser, setSelectedUser, setShowSidebar }) => {
  const [allUsers, setAllUsers] = useState([]);
  const [users, setUsers] = useState(allUsers);
  const [showMenu, setShowMenu] = useState(false);
  const backend_url = import.meta.env.VITE_BACKEND_URL;
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  // State variable for search input
  const [search, setSearch] = useState("");

  // Fetch all the users form the backend
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get(`${backend_url}/users/`);
      if (res && user.userId != "") {
        setUsers(res.data.filter((curr_user) => curr_user._id != user.userId));
        setAllUsers(
          res.data.filter((curr_user) => curr_user._id != user.userId)
        );
      }
    };

    fetchUsers();
  }, [user]);

  // Function that handles search
  const handleSearch = (e) => {
    const searchInput = e.target.value;
    setSearch(searchInput);

    const filteredUsers = allUsers.filter((user) =>
      user?.name.toLowerCase().includes(searchInput.toLowerCase())
    );
    setUsers(filteredUsers);
  };

  return (
    <div className="h-[100%] shadow-lg border border-gray-700 bg-black/10">
      {/* QuickChat icon and logo and hamburger icon */}
      <div className="flex justify-between items-center p-3">
        <div className="flex gap-2 items-center">
          <img src={assets.logo_icon} className="w-[30px] h-[30px]" />
          <p className="text-md text-white">Quick Chat</p>
        </div>
        <div className="relative">
          <img
            onClick={() => setShowMenu(!showMenu)}
            src={assets.menu_icon}
            className="w-[20px] h-[20px] cursor-pointer"
          />
          {showMenu && (
            <div
              className="text-sm absolute right-4 p-3 rounded-lg w-[100px]"
              style={{ background: "#271d4f" }}
            >
              {/* button to the profile section */}
              <Link to="/profile">
                <button className="m-1 cursor-pointer ">Edit Profile</button>
              </Link>
              <hr className="text-gray-500" />
              {/* Logout button */}
              <button className="m-1 cursor-pointer" onClick = {() => logout(navigate, setUser)}>Logout</button>
            </div>
          )}
        </div>
      </div>

      {/* Search bar to search the users */}
      <div className="flex items-center justify-center gap-3 rounded-lg p-2 ml-4">
        <img src={assets.search_icon} width="15px" height="15px" />
        <input
          value={search}
          onChange={handleSearch}
          placeholder="Search users..."
          className="rounded-lg p-1 text-sm outline-none"
        />
      </div>

      {/* Display all the users */}
      <div className="p-1">
        {users.map((user) => (
          <div
            onClick={() => {
              setSelectedUser(user);
              setShowSidebar(false);
            }}
            style={{
              background: selectedUser?.name == user?.name ? "#362a66" : "",
            }}
            className={`p-2 rounded-lg flex items-center gap-4 m-2 text-sm  cursor-pointer`}
          >
            <div>
              {user?.profilePic ? (
                <img
                  src={user?.profilePic}
                  className="w-[30px] h-[30px] rounded-full"
                />
              ) : (
                <img
                  src={assets.avatar_icon}
                  className="w-[30px] h-[30px] rounded-full"
                />
              )}
            </div>
            <div>
              <p>{user?.name}</p>
              <p className="text-gray-400">Online</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
