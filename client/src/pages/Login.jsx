import {useState, useContext, useEffect} from 'react';
import bgImg from "../assets/bgImage.svg";
import bigLogo from "../assets/logo_big.svg";
import axios from "axios"
import UserContext from '../context/UserContext.jsx';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const Login = () => {
  const backend_url = import.meta.env.VITE_BACKEND_URL;
  // State variable to signup or login form
  const [isSignUp, setIsSignUp] = useState(true);
  const {user, setUser} =  useContext(UserContext)
  const navigate = useNavigate();
  const token = localStorage.getItem("token")

  // Check if the user is already logged in
  // If yes, navigate to the chat dashboard
  useEffect(() => {
      if(token){
        navigate("/")
      }
  }, [])

  const toggleForm = () => {
    setIsSignUp(!isSignUp);
  }

  const [userInfo, setUserInfo] = useState({
    fullName: "",
    email: "",
    password: ""
  })

  const changeUsername = (e) => {
      const name = e.target.value;
      setUserInfo((prev) => ({...prev, fullName: name}))
  }

  const changeEmail = (e) => {
      const email= e.target.value;
      setUserInfo((prev) => ({...prev, email: email}))
  }

  const changePassword = (e) => {
      const pass = e.target.value;
      setUserInfo((prev) => ({...prev, password: pass}))
  }

  const login_error_notify = () => toast.error('An error occured during login.')
  const register_error_notify = () => toast.error("An error occured while registering user");

  const register = async () => {
  try {
    const res = await axios.post(`${backend_url}/auth/register`, userInfo);

    const data = res.data;
    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.id);
    localStorage.setItem("email", data.email);
    localStorage.setItem("name", data.name);

    setUser({
      userId: data.id,
      email: data.email,
      name: data.fullName,
      token: data.token,
    });

    navigate("/");
  } catch (err) {
    register_error_notify();
  }
};


 const login = async () => {
  try {
    const res = await axios.post(`${backend_url}/auth/login`, userInfo);

    const data = res.data;
    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.id);
    localStorage.setItem("email", data.email);
    localStorage.setItem("name", data.name);

    setUser({
      userId: data.id,
      email: data.email,
      name: data.fullName,
      token: data.token,
    });

    navigate("/");
  } catch (err) {
    login_error_notify();
  }
};

  const handleAuth = (e) => {
    e.preventDefault();
      if(isSignUp) register();
      else login();
  }


  return (
    <div
      className="min-h-screen flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col bg-cover bg-center backdrop-blur-lg"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <Toaster />
     <div className = "backdrop-blur-2xl w-full h-[100vh] flex gap-5 items-center justify-center">
      <div className = "hidden md:block">
        <img src = {bigLogo} className = "w-60 h-60"/>
      </div>

      <div className = "text-white p-4">
        {/* Signup and Login form */}
        <form className = "border-2 border-gray-400 p-5 rounded-lg flex flex-col gap-3">
          <h2 className = "text-2xl mb-2 font-bold">{isSignUp ? "Sign Up" : "Login"}</h2>
         {isSignUp && <div className = "w-[300px] p-2 border rounded-lg border-gray-500 mb-3 ">
              <input value = {userInfo.fullName} onChange = {changeUsername} type = "text" placeholder = "Enter Full Name" className = "outline-none border-none"/>
          </div>
          } 
          <div className = "w-[300px] p-2 border rounded-lg border-gray-500 mb-3 ">
              <input value = {userInfo.email} onChange={changeEmail} type = "email" placeholder = "Enter Email address" className = "outline-none border-none" />
          </div>

           <div className = "w-[300px] p-2 border rounded-lg border-gray-500 mb-3 ">
              <input value = {userInfo.password} onChange = {changePassword} type = "password" placeholder = "Enter your password" className = "outline-none border-none" />
          </div>

          <button onClick = {handleAuth} className = "rounded-lg bg-purple-600 p-3 mb-4 ">{isSignUp ? "Create Account": "Login Now"}</button>

          <div className = "flex gap-2 items-center mb-4 ">
            <input type = "checkbox" />
            <p className = "text-gray-300 text-sm">Agree to the terms of use and privacy policy.</p>
          </div>

          <div>
            <p>{isSignUp ? "Already have an account? ": "Create a new account "} {isSignUp ? <span onClick = {toggleForm} className = "text-purple-400 cursor-pointer ">Login here</span>: <span onClick = {toggleForm}  className = "cursor-pointer text-purple-400">Click here</span>}</p>
          </div>
        </form>
      </div>

     </div>
    </div>
  );
};

export default Login;
