import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BsFillGiftFill } from "react-icons/bs";

// Define bonus amounts for each day (for example)
const dailyRewards = [10, 20, 30, 40, 50, 60, 70]; // Day 1: 10 tokens, Day 2: 20, etc.
const DAY_INTERVAL = 24 * 3600; // 24 hours in seconds

const DailyBonus = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(Math.floor(Date.now() / 1000));
  const [bonusData, setBonusData] = useState({
    currentDay: 1,
    lastClaimTimestamp: 0,
  });
  const [timeLeft, setTimeLeft] = useState(0);

  // Retrieve bonusData from localStorage on mount
  useEffect(() => {
    const storedData = localStorage.getItem("dailyBonusData");
    let data = storedData ? JSON.parse(storedData) : { currentDay: 1, lastClaimTimestamp: 0 };

    // Check if the user missed the claim window (i.e. >24h passed)
    if (data.lastClaimTimestamp) {
      const nextAvailable = data.lastClaimTimestamp + DAY_INTERVAL;
      if (currentTime > nextAvailable) {
        // Missed the window: reset to day 1
        data = { currentDay: 1, lastClaimTimestamp: 0 };
        localStorage.setItem("dailyBonusData", JSON.stringify(data));
      }
    }
    setBonusData(data);
  }, [currentTime]);

  // Update current time every second and compute time left until next claim
  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      setCurrentTime(now);
      if (bonusData.lastClaimTimestamp) {
        const nextAvailable = bonusData.lastClaimTimestamp + DAY_INTERVAL;
        const diff = nextAvailable - now;
        setTimeLeft(diff > 0 ? diff : 0);
      } else {
        setTimeLeft(0);
      }
    }, 1000);
    return () => clearInterval(intervalId);
  }, [bonusData]);

  // Handle clicking the Claim Reward button on the active day card
  const handleClaimClick = () => {
    if (timeLeft > 0) {
      alert("Bonus not available yet. Please wait for the timer to finish.");
      return;
    }
    // Generate a random daily bonus token
    const bonusToken = Math.floor(Math.random() * 1000000).toString();
    localStorage.setItem("dailyBonusToken", bonusToken);
    // Redirect to the confirmation page
    navigate("/daily-bonus-confirmation");
  };

  return (
    <div className="bg-[#F5F7FB] pb-5 pt-2  md:px-2 justify-center">
      {/* Timer at the top */}
      <section className="md:mx-2 mb-4">
      <div className="container mx-auto md:px-3 px-4 text-center">
      <div className="p-2">
        {timeLeft > 0 ? (
          <p className="mb-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-2xl">
            Next Bonus Available In: {Math.floor(timeLeft / 3600)}h{" "}
            {Math.floor((timeLeft % 3600) / 60)}m {timeLeft % 60}s
          </p>
        ) : (
          <p className="mb-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-2xl">Bonus available now!</p>
        )}
      </div>
      </div>
      </section>
      {/* Render 7 bonus cards */}
      <section className="md:mx-2 md:mt-0 h-screen">
      <div className="container mx-auto md:px-3 px-4 text-center">
      <div className="grid grid-cols-3 md:grid-cols-4 md:gap-6 gap-2 md:pb-5">
        {dailyRewards.map((reward, index) => {
          const day = index + 1;
          // Determine card status:
          // - "claimed": day is less than the current bonus day.
          // - "active": day equals the current bonus day.
          // - "locked": day is greater than the current bonus day.
          const status =
            day < bonusData.currentDay ? "claimed" : day === bonusData.currentDay ? "active" : "locked";
          return (
            <div
              key={day}
              className={`rounded-3xl text-center flex flex-col ${
                status === "active"
                  ? "bg-white  shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-b-[#2f8f02] mt-5 lg:mt-0"
                  : status === "claimed"
                  ? "bg-white contrast-50 shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-b-[#2f8f02] mt-5 lg:mt-0"
                  : "bg-white contrast-50 shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-b-[#2f8f02] mt-5 lg:mt-0"
              }`}
              onClick={handleClaimClick}
            >
                <div className="py-4 flex justify-center rounded-t-3xl h-1/2 items-center bg-gradient-to-r from-[#7fff44b7] from-4% via-green-400 via-30% to-[#001aff6e] to-90%">
                <BsFillGiftFill className="text-white text-5xl" />
                </div>
              
              <div className="pt-4">
              <p className="mb-0 text-black font-semibold">{reward} Tokens</p>
              <p className="text-slate-500 mb-0 font-normal">Day {day}</p>
              </div>
            </div>
          );
        })}
      </div>
      </div>
      </section>
    </div>
  );
};

export default DailyBonus;
