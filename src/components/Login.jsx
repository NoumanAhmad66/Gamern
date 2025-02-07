import { useState } from "react";
import { FaUserGroup } from "react-icons/fa6";
import { MdEmail,MdPassword } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Login = ({ showLogin, hideloginform, }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [resetPassword, setResetPassword] = useState(false);
  const [users, setUsers] = useState([]); // Temporary user storage
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());

    console.log(obj);

    // Mock user validation
    const users = [{ email: "123@gmail.com", password: "123" }];

   // Check if the user exists
   const userExists = users.some(
    (user) => user.email === obj.email && user.password === obj.password
  );

  if (userExists) {
    navigate("/user/dashboard");
    hideloginform();
  } else {
    alert("Invalid email or password.");
  }
};
const handleSignUp = (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const obj = Object.fromEntries(formData.entries());

  // Check if email is already registered
  const userExists = users.some((user) => user.email === obj.email);
  if (userExists) {
    alert("Email is already registered. Please login.");
    return;
  }

  // Add new user to the users array
  setUsers((prevUsers) => [...prevUsers, obj]);
  alert("Account created successfully! Please login.");
  setSelectedRole(false); // Switch to login mode
};
  const handleResetPassword = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());

    console.log("Reset password for:", obj.email);
    alert("A reset password link has been sent to your email.");
    setResetPassword(false); // Close Reset Password form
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
                name="name"
                type="name"
                placeholder="User Name"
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