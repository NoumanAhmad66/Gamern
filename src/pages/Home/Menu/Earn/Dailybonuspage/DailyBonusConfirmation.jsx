import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../../../../../Hooks/config";

const DailyBonusConfirmation = () => {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(30);
  const [showClaimButton, setShowClaimButton] = useState(false);
  const [verificationStarted, setVerificationStarted] = useState(false);
  const [popupMessage, setPopupMessage] = useState(null);
  const [popupType, setPopupType] = useState(""); // "success" or "error"

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/user/daily-bonus");
    }
  }, [navigate]);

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

  const handleFinalClaim = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(`${API.GAMRNAPI}daily-bonus.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
     console.log(data);
      if (data.success) {
        setPopupMessage(data.success);
        setPopupType("success");
      } else if (data.error) {
        setPopupMessage(data.error);
        setPopupType("error");
      } else {
        setPopupMessage("Unexpected response.");
        setPopupType("error");
      }
    } catch (err) {
      console.error(err);
      setPopupMessage("Failed to connect to server.");
      setPopupType("error");
    }
  };

  const handleClosePopup = () => {
    navigate("/user/daily-bonus");
  };

  return (
    <div className="relative min-h-screen bg-[#222629] text-white flex flex-col items-center justify-center">
      {/* Main content */}
      <h1 className="font-bold text-center  bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] via-green-500 to-[#0e23e3] md:text-3xl text-xl">
        Daily Bonus Confirmation
      </h1>

      <div className="md:p-4 rounded mb-4 md:w-1/3 text-center z-10 md:mt-0 mt-4 w-10/12">
        {!verificationStarted && (
          <button onClick={handleVerify} className="main-btn rounded-md md:w-3/5 w-2/4 ">
            Verify
          </button>
        )}

        {verificationStarted && !showClaimButton && (
          <p>Verifying... Please wait {timer} seconds</p>
        )}

        {showClaimButton && (
          <button
            onClick={handleFinalClaim}
            className="main-btn rounded-md w-3/5"
          >
            Claim Reward
          </button>
        )}
      </div>

      {/* Modal Popup */}
      {popupMessage && (
        <>
          {/* Overlay */}
          <div className="fixed inset-0 bg-black bg-opacity-70 z-40"></div>

          {/* Modal */}
          <div className="fixed z-50 bg-white text-black px-6 py-4 rounded-xl shadow-lg w-11/12 max-w-md text-center">
            <p
              className={`mb-4 font-semibold ${
                popupType === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {popupMessage}
            </p>
            <button
              onClick={handleClosePopup}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DailyBonusConfirmation;
