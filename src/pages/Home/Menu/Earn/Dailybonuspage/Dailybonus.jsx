import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BsFillGiftFill } from "react-icons/bs";
import { API } from "../../../../../Hooks/config";

const DAY_INTERVAL = 24 * 3600; // 24 hours in seconds

const DailyBonus = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [currentTime, setCurrentTime] = useState(Math.floor(Date.now() / 1000));
  const [timeLeft, setTimeLeft] = useState(0);
  const [dailyRewards, setDailyRewards] = useState([]);
  const [lastClaim, setLastClaim] = useState(null);
  const [lastDay, setLastDay] = useState(null);
  const [error, setError] = useState("");

  // Fetch bonus configuration
  useEffect(() => {
    const fetchBonusInfo = async () => {
      try {
        const res = await fetch(`${API.GAMRNAPI}info.php`);
        const data = await res.json();
        if (!data?.daily_bonus) throw new Error("Invalid bonus data");

        const rewardsArray = Object.entries(data.daily_bonus).map(
          ([day, reward]) => ({
            day: parseInt(day),
            reward,
          })
        );

        setDailyRewards(rewardsArray);
      } catch (err) {
        console.error("info.php error:", err);
        setError("Failed to load bonus configuration.");
      }
    };

    fetchBonusInfo();
  }, []);

  // Fetch user's last claim status (extracted for reuse)
  const fetchClaimStatus = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Authorization token not found.");
      return;
    }

    try {
      const res = await fetch(`${API.GAMRNAPI}daily-bonus.php`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData?.error || "Failed to fetch claim status.");
      }

      const data = await res.json();

      setLastClaim(
        data.last_claim ? Math.floor(new Date(data.last_claim).getTime() / 1000) : null
      );
      setLastDay(data.last_day ?? null);
      setError("");
    } catch (err) {
      console.error("daily-bonus.php error:", err);
      setError(err.message || "Failed to fetch claim status.");
    }
  }, []);

  // Initial fetch and on "refresh" flag from navigation state
  useEffect(() => {
    fetchClaimStatus();
  }, [fetchClaimStatus]);

  useEffect(() => {
    if (location.state?.refresh) {
      fetchClaimStatus();
      // Clear the state to avoid repeated fetch on re-render
      navigate(location.pathname, { replace: true });
    }
  }, [location.state, fetchClaimStatus, navigate, location.pathname]);

  // Refetch claim status when tab/window gains focus
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchClaimStatus();
      }
    };

    window.addEventListener("focus", fetchClaimStatus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("focus", fetchClaimStatus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [fetchClaimStatus]);

  // Real-time countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      setCurrentTime(now);

      if (lastClaim) {
        const nextAvailable = lastClaim + DAY_INTERVAL;
        const remaining = nextAvailable - now;
        setTimeLeft(remaining > 0 ? remaining : 0);
      } else {
        setTimeLeft(0);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastClaim]);

  const handleClaimClick = (day) => {
    if (timeLeft > 0) {
      alert("Please wait before claiming again.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("User is not authenticated.");
      return;
    }

    navigate("/daily-bonus-confirmation", {
      state: { token },
    });
  };

  const isClaimAvailable = timeLeft <= 0;

  return (
    <div className="bg-[#F5F7FB] pb-5 pt-2 md:px-2 justify-center">
      {error && (
        <div className="text-red-500 text-center font-semibold mb-4">{error}</div>
      )}

      <section className="md:mx-2 mb-4">
        <div className="container mx-auto md:px-3 px-4 text-center">
          <div className="p-2">
            {isClaimAvailable ? (
              <p className="mb-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] via-green-500 to-[#0e23e3] text-2xl">
                Ready to claim your daily bonus!
              </p>
            ) : (
              <p className="mb-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] via-green-500 to-[#0e23e3] text-2xl">
                Next Bonus In: {Math.floor(timeLeft / 3600)}h{" "}
                {Math.floor((timeLeft % 3600) / 60)}m {timeLeft % 60}s
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="md:mx-2 md:mt-0">
        <div className="container mx-auto md:px-3 px-4 text-center">
          <div className="grid grid-cols-3 md:grid-cols-4 md:gap-6 gap-2 md:pb-5">
            {dailyRewards.map(({ day, reward }) => {
              let status = "locked";
              if (lastDay === null && day === 1) {
                status = "active";
              } else if (lastDay !== null && isClaimAvailable && day === lastDay + 1) {
                status = "active";
              } else if (day <= lastDay) {
                status = "claimed";
              }

              return (
                <div
                  key={day}
                  className={`rounded-3xl text-center flex flex-col ${
                    status === "active"
                      ? "bg-white shadow-[#0e23e36c] shadow-xl hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4 border-b-[#2f8f02] mt-5 lg:mt-0"
                      : "bg-white contrast-50 shadow-[#0e23e36c] shadow-xl cursor-not-allowed border-b-4 border-b-[#ccc] mt-5 lg:mt-0"
                  }`}
                  onClick={status === "active" ? () => handleClaimClick(day) : undefined}
                >
                  <div className="py-4 flex justify-center rounded-t-3xl h-1/2 items-center bg-gradient-to-r from-[#7fff44b7] via-green-400 to-[#001aff6e]">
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
