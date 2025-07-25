import { useEffect, useState } from "react";
import { FaCircleDollarToSlot, FaUserTie } from "react-icons/fa6";
import { API } from "../../../Hooks/config"; // Import your API config
import Loader from "../../../components/Loadercontent";

const Leaderboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [topUsers, setTopUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaderboardData = async () => {
      try {
        const token = localStorage.getItem("token");
        
        // Fetch current user data
        const userResponse = await fetch(`${API.GAMRNAPI}me.php`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        
        // Fetch top users
        const leaderboardResponse = await fetch(
          `${API.GAMRNAPI}leaderboard.php?_sort=balance:desc&_limit=10`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!userResponse.ok || !leaderboardResponse.ok) {
          throw new Error("Failed to fetch leaderboard data");
        }

        const userData = await userResponse.json();
        const leaderboardData = await leaderboardResponse.json();
        
        setCurrentUser(userData);
        setTopUsers(leaderboardData);
        console.log(userData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboardData();
  }, []);



  const formatCoins = (balance) => {
    if (!balance) return '0';
    
    if (balance >= 1000000) {
      return `${(balance / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
    }
    if (balance >= 1000) {
      return `${(balance / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    }
    return balance.toString();
  };
  return (
    <div className="bg-[#F5F7FB] py-4 px-2 h-full">
      {/* Leaderboard Header */}
      <div className="bg-[#222629] py-3 px-3 rounded-md shadow-xl  transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0 text-center">
        <h1 className="text-[#32e30e] text-3xl md:mb-3 mb-1 ">Leaderboard</h1>
        <p className="text-white text-sm">
          Earn Coins Daily For Log In. Keep Your Streak To Earn More!
        </p>
      </div>
      {loading && (
        <div className="justify-center items-center flex h-screen">
        <Loader/>
       </div>
      )}
       {/* Error State */}
       {error && (
        <div className="text-center py-5 text-red-500">
          {error}
        </div>
      )}

      {/* User Rank Info */}
      {!loading && !error && currentUser && (
      <div className="relative p-1 mt-3 rounded-2xl overflow-hidden">
        {/* Rotating border effect */}
        {/* Current User Rank Info */}
    
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2f8f02] via-lime-700 to-[#0e23e3] animate-spin-slow blur-xl opacity-100"></div>
        <div className="relative bg-[#222629] p-4 rounded-lg  flex items-center justify-between">
          <div className="flex items-center">
          <FaUserTie className="w-7 h-7 rounded-full mr-2" />
            <div>
              <h3 className="font-bold text-white mb-0">{currentUser.user_name}</h3>
              <p className="text-gray-400 text-sm mb-0">{formatCoins(currentUser.balance)} Coins</p>
            </div>
          </div>
          <p className="bg-[#32e30e] px-3 py-1 rounded-full text-sm">
          #{currentUser.rank} / Your Rank
          </p>
        </div>
       </div>
    )}
      {/* Leaderboard Users */}
      {!loading && !error && (
      <div className="mt-5 bg-[#222629] px-3 py-5 rounded-lg"> 
      {topUsers.map((user, index) => (
    <div className="relative p-1 mt-5 rounded-2xl overflow-hidden mb-2" key={user}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2f8f02] via-lime-700 to-[#0e23e3] animate-spin-slow blur-xl opacity-100"></div>
      <div className="relative flex items-center justify-between bg-[#F5F7FB] p-3 rounded-lg">
        <div className="flex items-center w-full">
          <h6 className="text-lg font-bold mr-3">{index + 1}</h6>
          <FaUserTie className="w-7 h-7 rounded-full mr-2" />
          
          <div className="flex justify-between items-center w-full ml-3 ">
            <h3 className="font-bold text-black mb-0">{user.user_name}</h3>
            <p className="text-black text-sm mb-0 flex items-center">
            {formatCoins(user.balance)}
              <FaCircleDollarToSlot className="text-yellow-500 ml-2 text-xl" />
            </p>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>
)}

    </div>
  );
};

export default Leaderboard;
