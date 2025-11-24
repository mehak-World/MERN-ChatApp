import { useState, useEffect } from "react";
import assets from "../assets/assets";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from 'react-hot-toast';



const Profile = () => {
  const [image, setImage] = useState(null);
  const [imagePreviewURL, setImagePreviewURL] = useState("");
  const navigate = useNavigate();
  const backend_url = import.meta.env.VITE_BACKEND_URL;
  // State variables for name and bio
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  // Access token from the local storage
  const token = localStorage.getItem("token");
  // setup toast notification
  const success_notify = () => toast.success('Updated successfully');
  const error_notify = () => toast.error("Error during updating")

  useEffect(() => {
    if (localStorage.getItem("token") == null) {
      navigate("/login");
    }
  }, []);

  // Fetch the user profile info from backend
  useEffect(() => {
    const getProfileInfo = async () => {
      const res = await axios.get(`${backend_url}/users/getProfileInfo`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      if (res) {
        setBio(res.data.bio);
        setName(res.data.name);
      }
    };

    getProfileInfo();
  }, []);

  const handleImageUpload = (e) => {
    const img = e.target.files[0];
    if (!img) return;

    setImage(img);
    const fileUrl = URL.createObjectURL(img);
    setImagePreviewURL(fileUrl);
  };

  // Update profile function
  const updateProfile = async () => {
    const res = await axios.post(
      `${backend_url}/users/update`,
      { bio, name },
      {
        headers: {
          authorization: `Bearer ${token}`,
        },
      }
    );

    if (res) {
      success_notify();
    }
    else{
      error_notify()
    }
  };

  return (
    <div className="flex justify-center items-center h-full p-3 text-white">
      <Toaster clasName = "absolute top-3" />
      <Link to="/">
        <button className="absolute top-10 left-10">
          <img src={assets.arrow_icon} className="w-10 h-10 cursor-pointer" />
        </button>
      </Link>
      <div
        className="border border-2 border-gray-400 backdrop-blur-2xl rounded-lg w-[60%] text-white flex items-center gap-5"
        style={{ padding: "40px" }}
      >
        <div className="flex flex-1 flex-col gap-5">
          <h2 className="text-gray-300 text-xl">Profile Details</h2>

          {!image && (
            <div className="flex gap-2 items-center">
              <img src={assets.avatar_icon} className="w-10 h-10" />
              <label htmlFor="image" className="cursor-pointer">
                Upload Profile image
              </label>

              <input
                id="image"
                type="file"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>
          )}

          {image && (
            <div>
              <img
                src={imagePreviewURL}
                className="rounded-full w-20 h-20 aspect-square"
              />
            </div>
          )}

          <div className="w-full p-2 border rounded-lg border-gray-500 mb-3 ">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="outline-none border-none"
            />
          </div>

          <div>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-2 border rounded-lg border-gray-500 mb-3 resize-none"
              placeholder="Enter Profile Bio"
            >
              {bio}
            </textarea>
          </div>

          <button
            className="rounded-lg bg-purple-600 p-3 mb-4 "
            onClick={updateProfile}
          >
            Save
          </button>
        </div>
        <div className="flex-0.25">
          <img src={assets.logo_icon} className="w-40 h-40" />
        </div>
      </div>
    </div>
  );
};

export default Profile;
