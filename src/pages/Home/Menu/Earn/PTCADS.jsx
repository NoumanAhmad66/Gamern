import React, { useEffect, useState, useRef } from "react";

const PTCADS = () => {
  const [tasks, setTasks] = useState([]);
  const [currentAd, setCurrentAd] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);
  const [tabActive, setTabActive] = useState(true);
  const [warning, setWarning] = useState(false);
  const [timerId, setTimerId] = useState(null);
  const [adWindowOpen, setAdWindowOpen] = useState(false);
  const [totalCoins, setTotalCoins] = useState(0); // Store total earned coins
  
  const adWindowRef = useRef(null); // Store ad window reference
  const timeLeftRef = useRef(timeLeft); // Track latest value

  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  useEffect(() => {
    // Load and sort tasks from localStorage 
    const storedTasks = JSON.parse(localStorage.getItem("task")) || [];
    storedTasks.sort(
      (a, b) =>
        parseInt(b.duration.match(/\d+/)[0]) - parseInt(a.duration.match(/\d+/)[0])
    );
    setTasks(storedTasks);
  }, []);

  const extractCoinsFromDuration = (duration) => {
    const match = duration.match(/\((\d+)\scoin/); // Extract number before "coin/View"
    return match ? parseInt(match[1]) : 0; // Convert to integer
  };
  

  useEffect(() => {
    const handleVisibilityChange = () => {
      setTabActive(!document.hidden);
    };

    // Monitor if the ad window is closed
    const checkAdWindowClosed = setInterval(() => {
      if (adWindowOpen && adWindowRef.current?.closed) {
        setAdWindowOpen(false);
        
        // Show warning only if the ad was closed before the timer completed
        if (timeLeftRef.current > 0) {
          setWarning(true);
          if (timerId) clearInterval(timerId);
        }
        clearInterval(checkAdWindowClosed);
      }
    }, 1000);

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (checkAdWindowClosed) clearInterval(checkAdWindowClosed);
    };
  }, [adWindowOpen, timerId]);

  const startAd = (task) => {
    setCurrentAd(task);
    const duration = parseInt(task.duration.match(/\d+/)[0]);
    setTimeLeft(duration);
    document.title = `⏳ ${duration}s - Viewing Ad`;

    // Open Ad Window
    const adWindow = window.open(task.url, "_blank");
    if (!adWindow) {
      alert("Popup blocked! Please allow popups to view the ad.");
      return;
    }
    adWindowRef.current = adWindow;
    setAdWindowOpen(true);

    // Start Countdown Timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          document.title = "✅ Ad Completed";
          return 0;
        }
        document.title = `⏳ ${prev - 1}s - Viewing Ad`;
        return prev - 1;
      });
    }, 1000);
    setTimerId(timer);
  };

  const handleSkipAd = () => {
    if (timerId) {
      clearInterval(timerId);
      setTimerId(null);
    }
    if (adWindowRef.current && !adWindowRef.current.closed) {
      adWindowRef.current.close();
    }
    document.title = "gamern";
    setCurrentAd(null);
    setAdWindowOpen(false);
    setWarning(false);
    setTimeLeft(null);
  };

  const retryAd = () => {
    if (currentAd) {
      startAd(currentAd);
      setWarning(false);
    }
  };

  const claimReward = () => {
    if (timeLeft === 0 && currentAd) {
      const earnedCoins = extractCoinsFromDuration(currentAd.duration);
      const newTotal = totalCoins + earnedCoins;
      
      setTotalCoins(newTotal);
      localStorage.setItem("totalCoins", JSON.stringify(newTotal));
  
      const storedTasks = JSON.parse(localStorage.getItem("task")) || [];
      const updatedTasks = storedTasks.map((task) =>
        task.id === currentAd.id && task.remainingViews > 0
          ? { ...task, remainingViews: task.remainingViews - 1, budget: task.budget - earnedCoins }
          : task
      );
  
      localStorage.setItem("task", JSON.stringify(updatedTasks)); // Save updated tasks
      
      setCurrentAd(null);
      setTasks(updatedTasks); // Update state with new tasks
      alert(`🎉 Reward Claimed! You earned ${earnedCoins} coins.`);
    }
  };
  

  return (
    <div className="bg-[#F5F7FB] py-5  md:px-2">
      {currentAd ? (
        <section className="md:mx-2 h-screen">
          <div className="container mx-auto md:px-3 px-4 text-center">
          <div className="bg-[#222629]  flex flex-col  py-5  rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0"
           >
           <div className="px-4 py-2 border-b-2 border-gray-700 ">
           <h1 className="text-2xl bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% ">You are currently viewing: {currentAd.name}</h1>
    
          <p className="mb-1">View the ad in the new window that has opened.</p>
          {timeLeft ? (<p>Do not close the window that has opened until the timer is complete.</p>)
          : (
            <p className="text-[#2f8f02]">
              You have completed the duration. Claim your reward now.
            </p>
          )}
          </div>
          
          
         <div className="mt-5">
          {warning ? (
            <p className="text-[#ff0000]">
            Oops! You closed the window. Skip this ad and try the next one.
          </p>
          ):(
            <div className="mt-8 px-4">
          <p className="-mb-2 text-sm">Time left: {timeLeft}s</p>
          <progress className="w-full h-1" value={timeLeft || 0} max={parseInt(currentAd.duration.match(/\d+/)[0])}  style={{ borderRadius: '20px', overflow: 'hidden'}}></progress>
          </div>
            
          )}
          </div>
          <div className="px-4 py-2 flex  justify-center mt-3">
          {timeLeft ? (
            <>
            <div className="w-3/4 gap-6 flex ">
            <button className="main-btn rounded-lg w-1/2" onClick={retryAd}>Retry This AD</button>
            <button className="main-btn rounded-lg w-1/2" onClick={handleSkipAd}>Skip</button>
            </div>
            </>
          ):(
            <button className="main-btn rounded-lg w-1/2" onClick={claimReward} disabled={timeLeft > 0}>
            Claim
          </button>
          ) }
          
          
          </div>
       
          </div>
          </div>
        </section>
      ) : (
        <section className="md:mx-2">
          <div className="text-center py-4 bg-gray-800 text-red-600">
  <h2 className="text-lg">💰 Total Coins: {totalCoins}</h2>
</div>
          <div className="container mx-auto md:px-3 px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 md:gap-12 gap-10 md:py-8">
          {tasks.map((task) => (
          <div
          key={task.id}
                  className="bg-[#222629] lg:h-72 h-56 flex flex-col  py-5  rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0"
                >
          
            <h1 className="text-2xl bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% border-b-2 border-gray-700 px-4 py-2">{task.name}</h1>
            <div className="px-4">
            <p>{task.description}</p>
            </div>
            <div className="mt-auto px-4">
            <p className="text-base text-slate-500">{task.duration}</p>
            <button className="main-btn rounded-lg w-full" onClick={() => startAd(task)}>View</button>
            </div>
            </div>
            ))}
          </div>
          </div>
        </section>
          
       
         

         
       
      )}
    </div>
  );
};

export default PTCADS;
