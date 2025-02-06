import { FaCircleDollarToSlot } from "react-icons/fa6";
import { FaUserTie } from "react-icons/fa";
const leaderboardData = [
  { id: 1, name: "Zain", coins: 153490751, earnRate: 100, rank: 1 },
  { id: 2, name: "Emerson", coins: 153490751, earnRate: 89.2, rank: 2 },
  { id: 3, name: "Emery", coins: 153490751, earnRate: 75.6, rank: 3 },
  { id: 4, name: "Kierra", coins: 153490751, earnRate: 5, rank: 4 },
  { id: 5, name: "Omar", coins: 153490751, earnRate: 4, rank: 5 },
];

const Leaderboard = () => {
  return (
    <div className="bg-[#F5F7FB] py-4 px-2">
      {/* Leaderboard Header */}
      <div className="bg-[#222629] py-3 px-3 rounded-md shadow-xl  transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0 text-center">
        <h1 className="text-[#32e30e] text-3xl md:mb-3 mb-1 ">Leaderboard</h1>
        <p className="text-white text-sm">
          Earn Coins Daily For Log In. Keep Your Streak To Earn More!
        </p>
      </div>

      {/* User Rank Info */}
      <div className="relative p-1 mt-3 rounded-2xl overflow-hidden">
        {/* Rotating border effect */}

        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2f8f02] via-lime-700 to-[#0e23e3] animate-spin-slow blur-xl opacity-100"></div>
        <div className="relative bg-[#222629] p-4 rounded-lg  flex items-center justify-between">
          <div className="flex items-center">
          <FaUserTie className="w-7 h-7 rounded-full mr-2" />
            <div>
              <h3 className="font-bold text-white">Mrfarahzad</h3>
              <p className="text-gray-400 text-sm mb-0">153,490,751 Coins</p>
            </div>
          </div>
          <p className="bg-[#32e30e] px-3 py-1 rounded-full text-sm">
            #12.3k / Your Rank
          </p>
        </div>
      </div>

      {/* Leaderboard Users */}
      <div className="mt-5 bg-[#222629] px-3 py-5 rounded-lg"> 
  {leaderboardData.map((user, index) => (
    <div className="relative p-1 mt-5 rounded-2xl overflow-hidden mb-2" key={user.id}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2f8f02] via-lime-700 to-[#0e23e3] animate-spin-slow blur-xl opacity-100"></div>
      <div className="relative flex items-center justify-between bg-[#F5F7FB] p-3 rounded-lg">
        <div className="flex items-center w-full">
          <h6 className="text-lg font-bold mr-3">{user.rank}</h6>
          <FaUserTie className="w-7 h-7 rounded-full mr-2" />
          
          <div className="flex justify-between items-center w-full ml-3 ">
            <h3 className="font-bold text-black mb-0">{user.name}</h3>
            <p className="text-black text-sm mb-0 flex items-center">
              {user.coins.toLocaleString()} 
              <FaCircleDollarToSlot className="text-yellow-500 ml-2 text-xl" />
            </p>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>

    </div>
  );
};

export default Leaderboard;
