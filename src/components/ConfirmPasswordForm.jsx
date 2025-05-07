import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API } from "../Hooks/config";

const ConfirmPasswordForm = () => {
  const { token } = useParams(); // The reset_pass_token from URL
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("Token from URL:", token);
  }, [token]);
  

  const handleReset = async (e) => {
    e.preventDefault();
  
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
  
    setLoading(true);
    setError("");
  
    try {
      const formData = new FormData();
      formData.append("token", token);
      formData.append("newPassword", password);
  
      console.log("Sending FormData:", {
        token: token,
        newPassword: password,
      });
  
      const response = await fetch(`${API.GAMRNAPI}reset-password.php`, {
        method: "POST",
        body: formData, // No need for headers
      });
  
      const resText = await response.text();
      console.log("Response text:", resText);
  
      try {
        const data = JSON.parse(resText);
        if (response.ok && !data.error) {
          // Navigate or redirect to homepage or login
          window.location.href = "https://gamern.xyz";
        } else {
          setError(data.error || "Failed to reset password.");
        }
      } catch (err) {
        setError("Invalid response from server.");
        console.error("JSON parse error:", resText);
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error("Fetch error:", err);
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
        {error && (
  <p className="text-red-600 text-center mt-2">{error}</p>
)}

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
