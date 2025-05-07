import { useState } from "react";
import { FaUserGroup } from "react-icons/fa6";
import { MdEmail,MdPassword } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { API } from "../Hooks/config";
import { useContext } from "react";
import { AuthContext } from "./AuthContext"; 

const Login = ({ showLogin, hideloginform, }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [resetPassword, setResetPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());
  
    try {
      const response = await fetch(`${API.GAMRNAPI}login.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: obj.email,
          password: obj.password,
        }),
      });
  
      const responseText = await response.text(); // Get raw response body as text
      try {
        const data = JSON.parse(responseText);
        
        if (response.ok) {
          setErrorMessage(""); // Clear any previous error
          localStorage.setItem("token", data.jwt);
          login(data.jwt); // Update AuthContext state
          navigate("/user/dashboard");
          hideloginform(); // Close the login form
        } else {
          const errorMessage = data.error || data.message || "Login failed.";
          setErrorMessage(errorMessage);
        }
  
      } catch (jsonError) {
        setErrorMessage("Server response is not valid JSON.");
      }
    } catch (error) {
      setErrorMessage("An error occurred. Please try again.");
    }
  };
  
  

  
  
  
  
  const handleSignUp = async (e) => {
    e.preventDefault();
  
    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());
  
    const requestBody = {
      name: obj.username,
      email: obj.email,
      password: obj.password,
    };
  
    try {
      const response = await fetch(`${API.GAMRNAPI}register.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
  
      const textResponse = await response.text();
  
      try {
        const data = JSON.parse(textResponse);
  
        if (response.ok) {
          setErrorMessage(""); // Clear any previous error
          // Optionally redirect or clear form here
        } else {
          const errorMessage = data.error || data.message || "Login failed.";
          setErrorMessage(errorMessage);
        }
  
      } catch (jsonError) {
        setErrorMessage("Server response is not valid JSON.");
      }
    } catch (error) {
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  
  
  

  const handleResetPassword = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());
  
    try {
      const response = await fetch(`${API.GAMRNAPI}request-pass-reset.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: obj.email }),
      });
  
      const responseText = await response.text();
      console.log(responseText); // Log the raw response for debugging
  
      try {
        const data = JSON.parse(responseText);
  
        if (response.ok) {
          setMessage("A password reset email has been sent to your email address.");
          setResetPassword(false); // Close the reset password form
        } else {
          const errorMessage = data.message || data.error || "Failed to send password reset email.";
          setErrorMessage(errorMessage);
        }
      } catch {
        setErrorMessage("Invalid server response.");
      }
    } catch {
      setErrorMessage("An error occurred. Please try again.");
    }
  };
  


  return (
    <>
     <div className="black-overlay w-full h-full fixed inset-0 duration-500 flex items-center justify-center overflow-hidden pt-14" style={{
      opacity : showLogin ? 1 : 0,
      visibility : showLogin ? 'visible' : 'hidden',
    }} onClick={hideloginform} >
      <div onClick={(e) => {e.stopPropagation()}} className="w-[19rem] md:w-[24rem] h-[23rem] md:h-[24rem] backdrop-blur-md bg-[#ffffff] rounded-xl border border-green-600 drop-shadow-2xl" >
    <div className='p-5'>
    <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-5 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] to-[#0e23e3]">
          {resetPassword
                  ? "Reset Password"
                  : selectedRole
                  ? "Sign in to your account"
                  : "Login to your account"}
        </h2>
        
      </div>

      <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
      {resetPassword ? (
        <form
        action="#"
        method="POST"
        className="space-y-6"
        onSubmit={handleResetPassword}
      >
        <div className="mt-2 flex items-center relative">
          <MdEmail className="absolute left-2 top-[0.6rem] z-10 w-4 h-4 text-slate-600" />
          <input
            id={resetPassword ? "reset-email" : "email"}
            name="email"
            type="email"
            placeholder="Email address"
            required
            autoComplete="email"
            className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
          />
        </div>
        <div>
          <button type="submit" className="main-btn w-full rounded-2xl">
            Reset Password
          </button>
        </div>
        <div className="flex items-center justify-center mt-5">
          <span className="text-sm/6 text-black">
            Don't have an account?{" "}
            <button
              className="hover:text-[#70da0d] hover:font-semibold"
              onClick={() => {
                setResetPassword(false);
                setSelectedRole(true);
              }}
            >
              Sign up
            </button>
          </span>
        </div>
      </form>
    ):(
      <form action="#" method="POST" className="space-y-6" onSubmit={selectedRole ? handleSignUp : handleLogin}>
          
          {
            selectedRole && 
            <div className="mt-2 flex items-center relative">
              <FaUserGroup className="absolute left-2 top-[0.6rem]  z-10 w-4 h-4 text-slate-600" />
              <input
                id="username"
                name="username"
                type="name"
                placeholder="Full Name"
                required
                autoComplete="name"
                className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
              >
                
              </input>
                
  
            </div>
          }
            <div className="mt-2 flex items-center relative">
            <MdEmail className="absolute left-2 top-[0.6rem]  z-10 w-4 h-4 text-slate-600" />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email address"
                required
                autoComplete="email"
                className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
              />
            </div>
          

            <div className="mt-2 flex items-center relative">
            <MdPassword className="absolute left-2 top-[0.6rem]  z-10 w-4 h-4 text-slate-600" />
              <input
                id="password"
                name="password"
                type="password"
                placeholder="password"
                required
                autoComplete="current-password"
                className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg "
              />
            </div>
           {
            !selectedRole &&
            <button className='text-slate-700 hover:text-[#da0d0dab] mt-0 text-[14px]' onClick={() => setResetPassword(true)}>
                  Forgot password?
            </button>}
         

          <div>
            <button
              type="submit"
              className="main-btn w-full rounded-2xl"
            >
              {selectedRole ? "Sign up" : "Login"}
            </button>
          </div>
        </form>
    )}
        
      </div>

      {!resetPassword && (
      <div className="flex items-center justify-center mt-5">
        <span className="text-sm/6 text-black">
          {selectedRole ? " Already have an account? ":"Don't have an account? "}
          <button className=' hover:text-[#70da0d] hover:font-semibold' onClick={() => setSelectedRole((prev) => !prev)}>
          {selectedRole ? "Login" : "Sign up"}
          </button>
        </span>
      </div>
        )}
     
     {errorMessage && (
  <p className="text-red-500 text-sm text-center mt-2">
    {errorMessage}
  </p>
)}

    </div>
     
    </div>
    </div>
    
  </>
  )
}

export default Login