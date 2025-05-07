import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API } from "../Hooks/config";

const ConfirmPasswordForm = () => {
  const { token } = useParams(); // The reset_pass_token from URL
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API.GAMRNAPI}auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token, newPassword: password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Password successfully changed. Please log in.");
        navigate("/login");
      } else {
        alert(data.message || "Failed to reset password.");
      }
    } catch (err) {
      console.error("Reset error:", err);
      alert("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

         <div className="w-[19rem] md:w-[24rem] h-[23rem] md:h-[24rem] backdrop-blur-md bg-[#ffffff] rounded-xl border border-green-600 drop-shadow-2xl p-5">
        <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-5 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] to-[#0e23e3]">Reset Password</h2>
        </div>
      <form
        onSubmit={handleReset}
       className="space-y-6"
      >
       
      
        <div className="mb-4">
          <input
            type="password"
            required
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
          />
        </div>
        <div className="mb-4">
          <input
            type="password"
            required
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="block w-full rounded-md bg-slate-200 ps-7 pe-3 py-1.5 placeholder:text-black focus:outline focus:outline-green-600 sm:text-sm/6 drop-shadow-lg"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="main-btn w-full rounded-2xl"
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>
        
      </form>
      </div>
      </div>
    </div>
  );
};

export default ConfirmPasswordForm;
