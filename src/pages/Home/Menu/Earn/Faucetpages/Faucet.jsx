import React, { useState, useEffect } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { LuAlarmClock } from "react-icons/lu";
import { IoMdClock } from "react-icons/io";
import { FaGripfire } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Faucet = () => {
  const navigate = useNavigate();
  // -----------------------------
  // Static Configuration
  // -----------------------------
  const CLAIM_INTERVAL = 8 * 60; // 8 minutes in seconds 

  // -----------------------------
  // State Variables
  // -----------------------------
  const [nextClaimTimestamp, setNextClaimTimestamp] = useState(
    () => {
      const saved = localStorage.getItem('faucetNextClaim');
      return saved ? parseInt(saved) : 0;
    }
  );
  const [timeLeft, setTimeLeft] = useState(0);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

   // Update both state and localStorage
   const updateNextClaim = (timestamp) => {
    setNextClaimTimestamp(timestamp);
    localStorage.setItem('faucetNextClaim', timestamp.toString());
  };

  // -----------------------------
  // Timer Effect: Calculate Time Left
  // -----------------------------
  useEffect(() => {
    const calcTimeLeft = () => {
      const now = Math.floor(Date.now() / 1000);
      const diff = nextClaimTimestamp - now;
      setTimeLeft(diff > 0 ? diff : 0);
    };

    // Calculate immediately and then update every second
    calcTimeLeft();
    const timerId = setInterval(calcTimeLeft, 1000);
    return () => clearInterval(timerId);
  }, [nextClaimTimestamp]);

  // -----------------------------
  // hCaptcha Callback
  // -----------------------------
  const onHCaptchaVerify = (token) => {
    setCaptchaToken(token);
  };


  // -----------------------------
  // Claim Reward Handler (Static Simulation)
  // -----------------------------
  const handleredirect = () => {
    // Check timer
    if (timeLeft > 0) {
      alert("Please wait until the timer finishes before claiming again.");
      return;
    }

    // Check captcha
    if (!captchaToken) {
      alert("Please complete the captcha verification.");
      return;
    }
     // Create a random token (e.g., a random number as a string)
     const faucetToken = Math.floor(Math.random() * 1000000).toString();
     localStorage.setItem('faucetToken', faucetToken);
     // Redirect to the faucet confirmation page
     navigate('/faucet-confirmation');
    // Simulate processing the claim
    setLoading(true);
    setTimeout(() => {

      // Set next claim timestamp to current time + claim interval
      updateNextClaim(Math.floor(Date.now() / 1000) + CLAIM_INTERVAL);

      // Reset captcha and anti-bot steps
      setCaptchaToken(null);
      setLoading(false);
    }, 1000);
  };

  // -----------------------------
  // Render UI
  // -----------------------------
  return (
    <div className="bg-[#F5F7FB] pb-5 pt-2  md:px-2 justify-center">
      {/* Top Banner Ad */}
      <section className="md:mx-2 mb-4">
          <div className="container mx-auto md:px-3 px-4 text-center">
       <div className="flex justify-center  items-center gap-4">
           {/* ad sekelton div */}
        <div className="w-full h-40 bg-gray-200 rounded-md" />
            {/* ad sekelton div */}
         <div className="w-full h-40 bg-gray-200 rounded-md" />
          {/* ad sekelton div */}
          <div className="w-full h-40 bg-gray-200 rounded-md" />
      </div>
      </div>
      </section>

      {/* Error Message */}
      {errorMsg && (
        <div className="bg-red-500 text-white p-2 mb-4 rounded">{errorMsg}</div>
      )}

      {/* Faucet Info */}
      <section className="md:mx-2 md:mt-0 mt-5">
      <div className="container mx-auto md:px-3 px-4 text-center">
        <h1 className="text-2xl text-slate-700 mb-0">Faucet</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-6 gap-2 md:py-5 px-12">
        <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
        <div className="flex justify-between items-center ">
        <div className="flex flex-wrap justify-around gap-1">
        <LuAlarmClock className="text-[#32e30e] text-5xl" />
        </div>
        <h3 className="mb-0 text-slate-500">
  {timeLeft > 0 ? (
    <>
    <span>Time Left <br />{" "} </span>
    <span className="mb-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90%">
      {`${Math.floor(timeLeft / 60)}m ${timeLeft % 60}s`}
    </span>
    </>
  ) : (
    <span className="uppercase mb-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90%">
      Ready to claim
    </span>
  )}
        </h3>
        </div>
        </div>
        <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
        <div className="flex justify-between items-center ">
        <div className="flex flex-wrap justify-around gap-1">
        <IoMdClock className="text-[#32e30e] text-5xl" />
        </div>
        <div className="flex flex-col">
        <h3 className="mb-0 text-slate-500 text-end">
          8
        </h3>
        <h3 className="mb-0 text-slate-500">
          Minutes
        </h3>
        </div>
        </div>
        </div>
        <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
        <div className="flex justify-between items-center ">
        <div className="flex flex-wrap justify-around gap-1">
        <FaGripfire className="text-[#32e30e] text-5xl" />
        </div>
        <div className="flex flex-col">
        <h3 className="mb-0 text-slate-500 text-end">Earn</h3>
        <h3 className="mb-0 text-slate-500">100 Tokens</h3>
        </div>
        </div>
        
        </div>
      </div>
      </div>
      </section>


      {/* hCaptcha Verification */}
      <section className="md:mx-2 md:mt-0 mt-5">
      <div className="container mx-auto md:px-3 px-4 text-center">
      <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
        <h2 className="mb-0 text-lg font-semibold text-white">Captcha Verification</h2>
       
        <div className="flex justify-center  items-center gap-4">
           {/* ad sekelton div */}
        <div className="w-full h-52 bg-gray-200 rounded-md" />
        <HCaptcha
          sitekey="f4ba0858-2566-4e94-965c-8cc8ce5e6c54"
          onVerify={onHCaptchaVerify}
        />
            {/* ad sekelton div */}
            <div className="w-full h-52 bg-gray-200 rounded-md" />
        </div>
      </div>
      </div>
      </section>

      {/* Claim Button */}
      <div className="mt-5 flex flex-col items-center">
      <button
        onClick={handleredirect}
        className="main-btn rounded-md"
        disabled={loading || timeLeft > 0}
      >
        {loading ? "Processing..." : "Collect Your Reward"}
      </button>
      </div>
      {/* Bottom Banner Ad */}
      <div className="w-full bg-blue-800 p-2 text-center mt-5">
      <div className="flex justify-center  items-center gap-4">
           {/* ad sekelton div */}
        <div className="w-full h-52 bg-gray-200 rounded-md" />
            {/* ad sekelton div */}
         <div className="w-full h-52 bg-gray-200 rounded-md" />
          {/* ad sekelton div */}
          <div className="w-full h-52 bg-gray-200 rounded-md" />
      </div>
      </div>
    </div>
  );
};

export default Faucet;
