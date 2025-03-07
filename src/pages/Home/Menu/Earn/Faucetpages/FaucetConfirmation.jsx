import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const FaucetConfirmation = () => {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(30); // 30-second timer
  const [showClaimButton, setShowClaimButton] = useState(false);
  const [verificationStarted, setVerificationStarted] = useState(false);

  // Check if the faucet token exists; if not, redirect back to the Faucet page.
  useEffect(() => {
    const token = localStorage.getItem('faucetToken');
    if (!token) {
    navigate('/user/dashboard');
    }
  }, [navigate]);

  // When the user clicks "Verify", start a 30-second countdown.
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

  // When the final claim button is clicked:
  // 1. Update the balance and claims remaining.
  // 2. Clear the faucet token.
  // 3. Show a success alert.
  // 4. Redirect back to the Faucet page.
  const handleClaim = () => {
    
    let balance = parseInt(localStorage.getItem('userBalance') || '0', 10);

    // Add reward tokens (e.g., 50 tokens)
    balance += 50;

    localStorage.setItem('userBalance', balance);
    localStorage.removeItem('faucetToken');

    alert('Reward claimed successfully! 50 tokens added.');
    navigate('/user/faucet');
  };

  return (
    <div className="min-h-screen bg-[#222629] text-white flex flex-col items-center justify-center">


      <h1 className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-3xl">Faucet Confirmation</h1>
      <div className="w-1/3 text-center mb-5">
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
            onClick={handleClaim}
            className="main-btn rounded-md w-3/5"
          >
            Claim Reward
          </button>
        )}
      </div>

    </div>
  );
};

export default FaucetConfirmation;
