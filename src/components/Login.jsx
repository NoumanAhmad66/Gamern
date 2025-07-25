import { useState, useEffect, useContext } from "react";
import { FaUserGroup, FaUsers } from "react-icons/fa6";
import { MdEmail, MdPassword } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { API } from "../Hooks/config";
import { AuthContext } from "./AuthContext";

const Login = ({ showLogin, hideloginform }) => {
  const [selectedRole, setSelectedRole] = useState(false); // false = login, true = signup
  const [resetPassword, setResetPassword] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Read referral from URL
 useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get("ref");
  if (ref) {
    setReferralCode(ref);
   
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}, []);



  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`${API.GAMRNAPI}login.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const text = await res.text();
      const data = JSON.parse(text);

      if (res.ok) {
        localStorage.setItem("token", data.token);
        login(data.token);
        navigate("/user/dashboard");
      } else {
        setErrorMessage(data.error || "Login failed.");
      }
    } catch {
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  // Signup handler
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    const formData = new FormData(e.target);
    const { username, email, password } = Object.fromEntries(
      formData.entries()
    );

    try {
      const res = await fetch(`${API.GAMRNAPI}register.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: username,
          email,
          password,
          refferal_code: referralCode,
        }),
      });

      const text = await res.text();
      const data = JSON.parse(text);

      if (res.ok) {
        setSuccessMessage("✅ Account created successfully! Redirecting...");
        setTimeout(() => {
          setSelectedRole(false); // Show login
          setSuccessMessage("");
        }, 2000);
      } else {
        setErrorMessage(data.message || "Registration failed.");
      }
    } catch {
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  // Password reset
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    const { email } = Object.fromEntries(new FormData(e.target).entries());

    try {
      const res = await fetch(`${API.GAMRNAPI}request-pass-reset.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const text = await res.text();
      const data = JSON.parse(text);

      if (res.ok) {
        setSuccessMessage("A password reset email has been sent.");
        setResetPassword(false);
      } else {
        setErrorMessage(data.message || "Failed to send reset email.");
      }
    } catch {
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div
      className="black-overlay w-full h-full fixed inset-0 duration-500 flex items-center justify-center overflow-hidden pt-14"
      style={{
        opacity: showLogin ? 1 : 0,
        visibility: showLogin ? "visible" : "hidden",
      }}
      onClick={hideloginform}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[19rem] md:w-[24rem] backdrop-blur-md bg-white rounded-xl border border-green-600 drop-shadow-2xl"
      >
        <div className="p-5">
          <h2 className="text-center text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] to-[#0e23e3]">
            {resetPassword
              ? "Reset Password"
              : selectedRole
              ? "Create your account"
              : "Login to your account"}
          </h2>

          <form
            className="mt-5 space-y-4"
            onSubmit={
              resetPassword
                ? handleResetPassword
                : selectedRole
                ? handleSignUp
                : handleLogin
            }
          >
            {/* Signup-only: Full Name */}
            {selectedRole && (
              <div className="relative flex items-center">
                <FaUserGroup className="absolute left-2 top-[0.6rem]  z-10 w-4 h-4 text-slate-600" />
                <input
                  name="username"
                  required
                  placeholder="Full Name"
                  className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
                />
              </div>
            )}

            {/* Email */}
            <div className="relative flex items-center">
              <MdEmail className="absolute left-2 top-[0.6rem]  z-10 w-4 h-4 text-slate-600" />
              <input
                name="email"
                type="email"
                required
                placeholder="Email address"
                className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
              />
            </div>

            {/* Password (not for reset) */}
            {!resetPassword && (
              <div className="relative flex items-center">
                <MdPassword className="absolute left-2 top-[0.6rem]  z-10 w-4 h-4 text-slate-600" />
                <input
                  name="password"
                  type="password"
                  required
                  placeholder="Password"
                  className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
                />
              </div>
            )}

            {/* Signup-only: Referral Code */}
            {selectedRole && (
              <div className="relative  flex items-center">
                <FaUsers className="absolute left-2 top-[0.6rem]  z-10 w-4 h-4 text-slate-600" />
                <input
                  name="refferal_code"
                  placeholder="Referral"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
                />
              </div>
            )}

            {/* Reset Password Link */}
            {!selectedRole && !resetPassword && (
              <button
                type="button"
                className="text-sm text-slate-700 hover:text-red-500"
                onClick={() => setResetPassword(true)}
              >
                Forgot password?
              </button>
            )}

            {/* Submit Button */}
            <button type="submit" className="main-btn w-full rounded-2xl">
              {resetPassword
                ? "Reset Password"
                : selectedRole
                ? "Sign up"
                : "Login"}
            </button>
          </form>
          {resetPassword && (
            <div className="mt-4 text-sm text-center">
              Don't have an account?{" "}
              <button
                className="hover:text-[#70da0d] hover:font-semibold"
                onClick={() => {
                  setResetPassword(false);
                  setSelectedRole(true);
                  setErrorMessage("");
                  setSuccessMessage("");
                }}
              >
                Sign up
              </button>
            </div>
          )}
          {/* Toggle between Login/Signup */}
          {!resetPassword && (
            <div className="mt-4 text-sm text-center">
              {selectedRole
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <button
                className=" hover:text-[#70da0d] hover:font-semibold"
                onClick={() => {
                  setSelectedRole((prev) => !prev);
                  setErrorMessage("");
                  setSuccessMessage("");
                }}
              >
                {selectedRole ? "Login" : "Sign up"}
              </button>
            </div>
          )}

          {/* Error or Success Messages */}
          {errorMessage && (
            <p className="text-red-500 text-sm text-center mt-2">
              {errorMessage}
            </p>
          )}
          {successMessage && (
            <p className="text-green-600 text-sm text-center mt-2">
              {successMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
