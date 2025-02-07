import React from "react";
import { dashboardStats } from "../../../../constants/index.js"; // Ensure correct path to your constants file
import { FaMoneyCheckAlt } from "react-icons/fa";

const Referral = () => {
  // Extract referral data from dashboardStats array
  const referralStat = dashboardStats.find(
    (stat) => stat.title === "Referrals"
  );

  // Dummy referral card data
  const referralLink = "https://example.com/referral/ABC123";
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
    <div className="bg-[#F5F7FB] md:py-5 pb-5  md:px-2">
      {/* Referral Card */}
      <section className="md:mx-2">
        <div className="bg-[#222629] text-white p-6 md:rounded-lg rounded-b-lg shadow-md mb-8">
          <h2 className="md:text-2xl text-lg font-bold text-white mb-5 ml-1 text-center">
            Referral History
          </h2>
          <div className="mb-8">
            <label className="block text-sm font-medium mb-1">
              Referral Link
            </label>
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
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-[#F5F7FB] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-lg cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
              <div className="flex gap-7">
                <div className="flex flex-wrap justify-around gap-1">
                  {referralStat?.icon && (
                    <referralStat.icon className="text-[#32e30e] text-5xl" />
                  )}
                </div>

                <div className="flex flex-col text-left">
                  <h3 className="text-slate-600 md:mb-0 mb-2">
                    {referralStat.title}
                  </h3>
                  {referralStat.value && (
                    <p className="text-slate-900">{referralStat.value}</p>
                  )}
                </div>
              </div>
            </div>
            
              <div className="bg-[#F5F7FB] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-lg cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
                <div className="flex gap-7">
                  <FaMoneyCheckAlt className="text-[#32e30e] text-5xl" />
                  <div className="flex flex-col text-left">
                    <h3 className="text-slate-600 md:mb-0 mb-2">
                      Referral Commission
                    </h3>
                    <p className="text-slate-900">
                      ${referralCommission.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
               
              <div className="bg-[#F5F7FB] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-lg cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0 text-center">
          <p className="mt-2 text-sm text-slate-600">
              Claim your commission to increase your earnings.
            </p>
            <button className="main-btn rounded-md  text-white">
              Claim Referral Commission
            </button>
            
          </div>
          </div>
        </div>
      </section>
      {/* Referral Table */}
      <div className="container mx-auto md:px-3 px-4 ">
        <h2 className="md:text-2xl text-lg font-bold text-gray-900 mb-4 ml-1">
          Referral History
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
