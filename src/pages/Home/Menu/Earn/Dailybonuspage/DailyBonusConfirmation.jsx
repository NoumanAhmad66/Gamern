import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const DailyBonusConfirmation = () => {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(30); // 30-second timer for verification
  const [showClaimButton, setShowClaimButton] = useState(false);
  const [verificationStarted, setVerificationStarted] = useState(false);

  // Check if daily bonus token exists; if not, redirect back to Daily Bonus page.
  useEffect(() => {
    const token = localStorage.getItem("dailyBonusToken");
    if (!token) {
      navigate("/user/daily-bonus");
    }
  }, [navigate]);

  // When "Verify" is clicked, start the 30-sec timer.
  const handleVerify = () => {
    setVerificationStarted(true);
    const intervalId = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          setShowClaimButton(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // When final claim is clicked:
  // 1. Update the user's balance.
  // 2. Update the daily bonus data.
  // 3. Clear the daily bonus token.
  // 4. Show a success alert and redirect back to Daily Bonus page.
  const handleFinalClaim = () => {
    // Get bonus data from localStorage
    const storedData = localStorage.getItem("dailyBonusData");
    let bonusData = storedData ? JSON.parse(storedData) : { currentDay: 1, lastClaimTimestamp: 0 };

    // Determine reward for the current day (from our dailyRewards array)
    const dailyRewards = [10, 20, 30, 40, 50, 60, 70];
    const currentDay = bonusData.currentDay;
    const reward = dailyRewards[currentDay - 1];

    // Update user balance (stored in localStorage for this demo)
    let userBalance = parseInt(localStorage.getItem("userBalance") || "0", 10);
    userBalance += reward;
    localStorage.setItem("userBalance", userBalance);

    // Update bonusData: If current day is less than 7, increment it; otherwise, reset to 1.
    if (currentDay < 7) {
      bonusData.currentDay = currentDay + 1;
    } else {
      bonusData.currentDay = 1;
    }
    // Set lastClaimTimestamp to now
    bonusData.lastClaimTimestamp = Math.floor(Date.now() / 1000);
    localStorage.setItem("dailyBonusData", JSON.stringify(bonusData));

    // Clear the bonus token
    localStorage.removeItem("dailyBonusToken");

    alert(`Success! You have received ${reward} tokens.`);
    navigate("/user/daily-bonus");
  };

  return (
    <div className="min-h-screen bg-[#222629] text-white flex flex-col items-center justify-center">

      <h1 className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-3xl">Daily Bonus Confirmation</h1>
      <div className="p-4 rounded mb-4 w-1/3 text-center">
        {/* Show Verify button if verification hasn't started */}
        {!verificationStarted && (
          <button
            onClick={handleVerify}
            className="main-btn rounded-md w-3/5"
          >
            Verify
          </button>
        )}

        {/* If verification started but timer is running, show countdown */}
        {verificationStarted && !showClaimButton && (
          <p>Verifying... Please wait {timer} seconds</p>
        )}

        {/* When timer ends, show the Final Claim button */}
        {showClaimButton && (
          <button
            onClick={handleFinalClaim}
            className="main-btn rounded-md w-3/5"
          >
            Claim Reward
          </button>
        )}
      </div>
    </div>
  );
};

export default DailyBonusConfirmation;
