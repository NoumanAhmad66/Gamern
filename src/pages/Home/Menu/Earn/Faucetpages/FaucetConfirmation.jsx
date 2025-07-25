import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { API } from "../../../../../Hooks/config";

const FaucetConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const faucetToken = location?.state?.token;

  const [timer, setTimer] = useState(3);
  const [verificationStarted, setVerificationStarted] = useState(false);
  const [showClaimButton, setShowClaimButton] = useState(false);
  const [popupMessage, setPopupMessage] = useState(null);
  const [popupType, setPopupType] = useState(""); // "success" or "error"
  const [isClaiming, setIsClaiming] = useState(false);

  // Redirect if no token
  useEffect(() => {
    if (!faucetToken) {
      navigate("/user/faucet");
    }
  }, [faucetToken, navigate]);

  // Start countdown
  useEffect(() => {
    if (!verificationStarted) return;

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

    return () => clearInterval(intervalId);
  }, [verificationStarted]);

  const handleVerify = () => {
    if (!verificationStarted) {
      setVerificationStarted(true);
    }
  };

  const handleClaim = async () => {
     const token = localStorage.getItem("token");
    if (!faucetToken || isClaiming) return;

    setIsClaiming(true);
    try {
      const response = await fetch(`${API.GAMRNAPI}faucet.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          
        },
        body: JSON.stringify({ token: faucetToken }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setPopupMessage(data.success);
        setPopupType("success");
      } else {
        setPopupMessage(data.error || "Something went wrong.");
        setPopupType("error");
      }
    } catch (err) {
      console.error("Claim Error:", err);
      setPopupMessage("Unable to connect to the server.");
      setPopupType("error");
    } finally {
      setIsClaiming(false);
    }
  };

  const handleClosePopup = () => {
    navigate("/user/faucet");
  };

  return (
    <div className="min-h-screen bg-[#222629] text-white flex flex-col items-center justify-center">
      <h1 className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] via-green-500 to-[#0e23e3] text-3xl">
        Faucet Confirmation
      </h1>

      <div className="w-1/3 text-center mb-5">
        {!verificationStarted && (
          <button
            onClick={handleVerify}
            className="main-btn rounded-md w-3/5"
          >
            Verify
          </button>
        )}

        {verificationStarted && !showClaimButton && (
          <p>Verifying... Please wait {timer} seconds</p>
        )}

        {showClaimButton && (
          <button
            onClick={handleClaim}
            disabled={isClaiming}
            className="main-btn rounded-md w-3/5"
          >
            {isClaiming ? "Claiming..." : "Claim Reward"}
          </button>
        )}
      </div>

      {/* Popup */}
      {popupMessage && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-70 z-40"></div>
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

export default FaucetConfirmation;
