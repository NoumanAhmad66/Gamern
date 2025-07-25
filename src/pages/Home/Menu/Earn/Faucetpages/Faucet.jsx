import React, { useState, useEffect } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { LuAlarmClock } from "react-icons/lu";
import { IoMdClock } from "react-icons/io";
import { FaGripfire } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { API } from "../../../../../Hooks/config";

const Faucet = () => {
  const navigate = useNavigate();
  const [interval, setIntervalSeconds] = useState(0);
  const [reward, setReward] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const token = localStorage.getItem("token");

  // Fetch faucet interval and reward
  useEffect(() => {
    const fetchFaucetInfo = async () => {
      try {
        const res = await fetch(`${API.GAMRNAPI}info.php`);
        const data = await res.json();
        console.log(data);
        setIntervalSeconds(Number(data.faucet_interval));
        setReward(Number(data.faucet_reward));
      } catch (err) {
        console.error("Faucet info error:", err);
        setErrorMsg("Failed to load faucet info. Try again later.");
      }
    };
    fetchFaucetInfo();
  }, []);

// Fetch time and last claim timestamp

useEffect(() => {
  const fetchClaimInfo = async () => {
    if (!token) return setErrorMsg("Authentication token not found.");

    try {
      // Get current server time (timestamp in seconds)
      const timeRes = await fetch(`${API.GAMRNAPI}time.php`, {
        headers: { Accept: "application/json" },
      });
      const { current_time } = await timeRes.json();
      console.log(current_time);
      // Get last claim time (timestamp in seconds)
      const claimRes = await fetch(`${API.GAMRNAPI}faucet.php`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const claimData = await claimRes.json();
      console.log(claimData);
      if (!claimRes.ok) throw new Error(claimData.error || "Error fetching claim status.");

     const lastClaim = new Date(claimData.last_claim).getTime() / 1000;
const currentTime = new Date(current_time).getTime() / 1000;
const nextClaim = lastClaim + interval * 60; // interval is in minutes
const remaining = Math.floor(nextClaim - currentTime);

setTimeLeft(remaining > 0 ? remaining : 0);

    } catch (err) {
      console.error("Fetch time/claim error:", err);
      setErrorMsg(err.message || "Failed to fetch time or claim info.");
    }
  };

  if (interval > 0) fetchClaimInfo();

  // Refresh claim info when window/tab gains focus
  const handleFocus = () => {
    if (interval > 0) fetchClaimInfo();
  };

  window.addEventListener("focus", handleFocus);
  return () => window.removeEventListener("focus", handleFocus);
}, [interval, token]);



  // Countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const onHCaptchaVerify = (token) => {
    setCaptchaToken(token);
  };

  const handleClaim = () => {
    setErrorMsg("");

    if (timeLeft > 0) {
      return setErrorMsg("Please wait for the timer to expire.");
    }

    if (!captchaToken) {
      return setErrorMsg("Captcha verification required.");
    }

    if (!token) {
      return setErrorMsg("User authentication failed.");
    }

    setLoading(true);

    try {
      navigate("/faucet-confirmation", {
        state: {token },
      });
    } catch (err) {
      console.error("Navigation error:", err);
      setErrorMsg(err.message || "Failed to proceed. Try again.");
    } finally {
      setCaptchaToken(null);
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F5F7FB] pb-5 pt-2 md:px-2 justify-center">
      {/* Banner Ads */}
      <section className="md:mx-2 mb-4">
        <div className="container mx-auto text-center flex justify-center gap-4">
          <div className="w-full h-40 bg-gray-200 rounded-md" />
          <div className="w-full h-40 bg-gray-200 rounded-md" />
          <div className="w-full h-40 bg-gray-200 rounded-md" />
        </div>
      </section>

      {/* Error */}
      {errorMsg && (
        <div className="bg-red-500 text-white p-2 mb-4 rounded text-center">
          {errorMsg}
        </div>
      )}

      {/* Faucet Info */}
      <section className="container mx-auto text-center px-4 md:px-3">
        <h1 className="text-2xl text-slate-700">Faucet</h1>
        <div className="grid md:grid-cols-3 gap-2 md:gap-6 py-5 px-12">
           <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
            <div className="flex justify-between items-center">
               
            <LuAlarmClock className="text-[#32e30e] text-5xl" />
            <h3 className="text-slate-500">
              {timeLeft > 0 ? (
                <>
                  <span>Time Left <br /></span>
                  <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] via-green-500 to-[#0e23e3]">
                    {`${Math.floor(timeLeft / 60)}m ${timeLeft % 60}s`}
                  </span>
                </>
              ) : (
                <span className="uppercase font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] via-green-500 to-[#0e23e3]">
                  Ready to claim
                </span>
              )}
            </h3>
            </div>
          </div>

          <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
            <div className="flex justify-between items-center">
            <IoMdClock className="text-[#32e30e] text-5xl" />
            <div className="flex flex-col">
              <h3 className="mb-0 text-slate-500 text-end">{interval}</h3>
              <h3 className="mb-0 text-slate-500 text-end">Minutes</h3>
            </div>
            </div>
          </div>

           <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
            <div className="flex justify-between items-center">
            <FaGripfire className="text-[#32e30e] text-5xl" />
            <div className="flex flex-col">
              <h3 className="mb-0 text-slate-500 text-end">Earn</h3>
              <h3 className="mb-0 text-slate-500 text-end">{reward} Tokens</h3>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Captcha */}
      <section className="container mx-auto text-center px-4 md:px-3 mt-5">
        <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4 border-[#2f8f02]">
          <h2 className="text-lg font-semibold text-white">Captcha Verification</h2>
          <div className="flex justify-center gap-4 mt-3">
            <div className="w-full h-52 bg-gray-200 rounded-md" />
            <HCaptcha
              sitekey="f4ba0858-2566-4e94-965c-8cc8ce5e6c54"
              onVerify={onHCaptchaVerify}
            />
            <div className="w-full h-52 bg-gray-200 rounded-md" />
          </div>
        </div>
      </section>

      {/* Claim Button */}
      <div className="mt-5 flex flex-col items-center">
        <button
          onClick={handleClaim}
          className="main-btn rounded-md"
          disabled={loading || timeLeft > 0}
        >
          {loading ? "Processing..." : "Collect Your Reward"}
        </button>
      </div>

      {/* Bottom Banner */}
      <div className="w-full bg-blue-800 p-2 text-center mt-5">
        <div className="flex justify-center gap-4">
          <div className="w-full h-52 bg-gray-200 rounded-md" />
          <div className="w-full h-52 bg-gray-200 rounded-md" />
          <div className="w-full h-52 bg-gray-200 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default Faucet;
