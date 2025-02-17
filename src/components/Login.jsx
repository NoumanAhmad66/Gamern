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
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());

    try {
      // Step 1: Check if the email exists
      const emailCheckResponse = await fetch(
        `${API.GAMRNAPI}users?filters[email][$eq]=${obj.email}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      const users = await emailCheckResponse.json();

      if (!users || users.length === 0) {
        alert("No account found with this email. Please create an account.");
        return;
      }

      // Step 2: Email exists, now check password
      const response = await fetch(`${API.GAMRNAPI}auth/local`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier: obj.email,
          password: obj.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");
        localStorage.setItem("token", data.jwt);
        login(data.jwt); // Update AuthContext state
        navigate("/user/dashboard");
        hideloginform();
      } else {
        alert("Incorrect password. Please try again.");
      }
    } catch (error) {
      console.error("Error logging in:", error);
      alert("An error occurred. Please try again.");
    }
  };

  
  
  
  
  const handleSignUp = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());
    const extractedUsername = obj.email.split("@")[0];

    const requestBody = {
      username: extractedUsername,
      email: obj.email,
      password: obj.password,
     
    };

    console.log("Signup Request Body:", JSON.stringify(requestBody)); // Check before sending

    try {
      const response = await fetch(`${API.GAMRNAPI}auth/local/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      console.log("Signup Response:", data); // Check the full response

      if (response.ok) {
        alert("Sign-up successful!");
        // ... any other actions after successful signup
      } else {
        // Improved Error Handling (Crucial):
        if (data.error) {
          console.error("Strapi Error:", data.error); // Log the full error object
          alert(data.error.message || "Sign-up failed.");
        } else if (data.message) {  // Check for Strapi messages
          console.error("Strapi Message:", data.message);
          alert(data.message || "Sign-up failed.");
        } else {
          console.error("Signup failed:", data); // Log the full response data
          alert("Sign-up failed. Check console for details.");
        }
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("An error occurred. Please try again.");
    }
  };
  
  
  

const handleResetPassword = async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const obj = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(`${API.GAMRNAPI}auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: obj.email }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("A password reset email has been sent to your email address.");
      setResetPassword(false); // Close the reset password form
    } else {
      alert(data.message || "Failed to send password reset email.");
    }
  } catch (error) {
    console.error("Error resetting password:", error);
    alert("An error occurred. Please try again.");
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
    </div>
     
    </div>
    </div>
    
  </>
  )
}

export default Login