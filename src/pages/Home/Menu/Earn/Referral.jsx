import React from "react";
import { dashboardStats } from "../../../../constants/index.js"; // Ensure correct path to your constants file
import { FaMoneyCheckAlt } from "react-icons/fa";

const Referral = () => {
  // Extract referral data from dashboardStats array
  const referralStat = dashboardStats.find(
    (stat) => stat.title === "Referrals"
  );

  // Dummy referral card data
  const referralLink = "ABC123";
  const referralCommission = 25.5; // Referral commission amount

  // Dummy referrals data for the table
  const referralsData = [
    { id: 1, name: "Alice", joinDate: "2025-01-10", totalEarning: 10.5 },
    { id: 2, name: "Bob", joinDate: "2025-01-12", totalEarning: 15.75 },
    { id: 3, name: "Charlie", joinDate: "2025-01-15", totalEarning: 20.0 },
    // Add more referral records as needed
  ];

  // Function to copy the referral link to clipboard
  const copyReferralLink = () => {
    navigator.clipboard
      .writeText(referralLink)
      .then(() => alert("Referral link copied to clipboard!"))
      .catch(() => alert("Failed to copy referral link."));
  };

  return (
    <div className="bg-[#F5F7FB] md:py-5 pb-5  md:px-2 h-screen">
      {/* Referral Card */}
      <section className="md:mx-2">
      <div className="container mx-auto md:px-3 px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-2 md:py-5">
          <div className="bg-[#222629] flex flex-col justify-between py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
           
           <h3 className="text-slate-400 md:mb-0 mb-2">
              Referral Link
            </h3>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={referralLink}
                readOnly
                className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
              />
              <button
                onClick={copyReferralLink}
                className="main-btn rounded-md text-white text-sm"
              >
                Copy
              </button>
            </div>
          
          
          </div>
            <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
              <div className="flex justify-between">
                <div className="flex">
                  {referralStat?.icon && (
                    <referralStat.icon className="text-[#32e30e] text-5xl" />
                  )}
                </div>

                <div className="flex flex-col text-left">
                  <h3 className="text-slate-600 md:mb-0 mb-2">
                    {referralStat.title}
                  </h3>
                  {referralStat.value && (
                    <p className="text-right">{referralStat.value}</p>
                  )}
                </div>
              </div>
            </div>
            
              <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
                <div className="flex  justify-between">
                  <div className="flex">
                  <FaMoneyCheckAlt className="text-[#32e30e] text-5xl" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-slate-600 md:mb-0 mb-2 text-right">
                      Referral commission
                    </h3>
                    <p className="text-right">
                      ${referralCommission.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
               
              <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0 text-center">
          <p className="mt-2 text-sm text-slate-600">
              Claim & increase your earnings.
            </p>
            <button className="main-btn rounded-md  text-white">
              Claim Commission
            </button>
            
          </div>
          </div>
        </div>
       
      </section>
      {/* Referral Table */}
      <div className="container mx-auto md:px-3 px-4 ">
        <h2 className="md:text-2xl text-lg font-bold text-gray-900 mb-4 ml-1 mt-4">
          Referral History List
        </h2>
        <div className="bg-white shadow-lg shadow-[#0e23e36c]  rounded-lg overflow-hidden border-b-4  border-[#2f8f02]">
          {/* Ensure table is scrollable */}
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left rtl:text-right  ">
              <thead className="md:text-base text-sm  text-center  md:table-header-group bg-gray-800 text-white">
                <tr className="border-b">
                  <th className="md:px-6 px-3 py-3">No.</th>
                  <th className="md:px-6 px-3 py-3">Name</th>
                  <th className="md:px-6 px-3 py-3">Join Date</th>
                  <th className="md:px-6 px-3 py-3">Total Earning</th>
                </tr>
              </thead>
              <tbody>
                {referralsData.map((referral, index) => (
                  <tr
                    key={referral.id}
                    className="border-b  hover:bg-gray-100  text-center md:text-base text-sm"
                  >
                    <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                      {index + 1}
                    </td>
                    <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                      {referral.name}
                    </td>
                    <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                      {referral.joinDate}
                    </td>
                    <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${referral.totalEarning.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Referral;
