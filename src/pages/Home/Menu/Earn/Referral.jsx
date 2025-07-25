import React, { useEffect, useState } from "react";
import { FaMoneyCheckAlt } from "react-icons/fa";
import { dashboardStats } from "../../../../constants/index.js";
import { API } from "../../../../Hooks/config";

const Referral = () => {
  const [referralLink, setReferralLink] = useState("");
  const [referralStat, setReferralStat] = useState({ title: "Total Referrals", value: 0 });
  const [referralCommission, setReferralCommission] = useState(null);
  const [referralsData, setReferralsData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReferralCommission = async () => {
      try {
        const response = await fetch(`${API.GAMRNAPI}info.php`);
        const data = await response.json();
        
        console.log("Parsed info.php data:", data);
        if (!data?.referral_commission) {
          throw new Error("Referral commission missing");
        }
        setReferralCommission(data.referral_commission);
      } catch (err) {
        console.error("info.php error:", err);
        setError("Failed to load referral commission.");
      }
    };
    fetchReferralCommission();
  }, []);

  useEffect(() => {
    const fetchReferralData = async () => {
      try {
        const token = localStorage.getItem("token") || "";

        const response = await fetch(`${API.GAMRNAPI}refferal.php`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const text = await response.text();
        console.log("Raw response from refferal.php:", text);

        const data = JSON.parse(text);
        console.log("Parsed referral data:", data);

        setReferralLink(`${window.location.origin}?ref=${data.refferal_code || ""}`);
        setReferralStat({ title: "Total Referrals", value: data.total_referrals || 0 });
        setReferralsData(data.referred_users || []);
      } catch (err) {
        console.error("refferal.php error:", err);
        setError(err.message || "Failed to fetch referral data.");
      }
    };

    fetchReferralData();
  }, []);

  const copyReferralLink = () => {
    if (!referralLink) return alert("No referral link to copy.");
    navigator.clipboard
      .writeText(referralLink)
      .then(() => alert("Referral link copied to clipboard!"))
      .catch(() => alert("Failed to copy referral link."));
  };

  const IconComponent =
    referralStat && referralStat.title
      ? dashboardStats.find((stat) => stat.title === referralStat.title)?.icon
      : null;

  return (
    <div className="bg-[#F5F7FB] md:py-5 pb-5 md:px-2 h-screen">
      {error && (
        <div className="text-red-500 text-center font-semibold mb-4">{error}</div>
      )}

      {/* Referral Card */}
      <section className="md:mx-2">
        <div className="container mx-auto md:px-3 px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-10 gap-2 md:py-5 lg:px-16">
            <div className="bg-[#222629] flex flex-col justify-between py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4 border-[#2f8f02] mt-5 lg:mt-0">
              <h3 className="text-slate-400 md:mb-0 mb-2">Referral Link</h3>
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

            <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4 border-[#2f8f02] mt-5 lg:mt-0">
              <div className="flex justify-between items-center">
                <div className="flex">
                  {IconComponent && <IconComponent className="text-[#32e30e] text-5xl" />}
                </div>
                <div className="flex flex-col text-left">
                  <h3 className="text-slate-600 md:mb-0 mb-2">
                    {referralStat?.title}
                  </h3>
                  <p className="text-right">{referralStat?.value ?? "0"}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4 border-[#2f8f02] mt-5 lg:mt-0">
              <div className="flex justify-between items-center">
                <div className="flex">
                  <FaMoneyCheckAlt className="text-[#32e30e] text-5xl" />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-slate-600 md:mb-0 mb-2 text-right">Referral commission</h3>
                  {referralCommission !== null && !isNaN(referralCommission) ? (
                    <p className="text-right">${Number(referralCommission).toFixed(2)}</p>
                  ) : (
                    <p className="text-right">N/A</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Table */}
      <div className="container mx-auto md:px-3 px-4 ">
        <h2 className="md:text-2xl text-lg font-bold text-gray-900 mb-4 ml-1 mt-4">
          Referral History List
        </h2>
        <div className="bg-white shadow-lg shadow-[#0e23e36c] rounded-lg overflow-hidden border-b-4 border-[#2f8f02]">
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left rtl:text-right">
              <thead className="md:text-base text-sm text-center md:table-header-group bg-gray-800 text-white">
                <tr className="border-b">
                  <th className="md:px-6 px-3 py-3">No.</th>
                  <th className="md:px-6 px-3 py-3">Name</th>
                  <th className="md:px-6 px-3 py-3">Join Date</th>
                  <th className="md:px-6 px-3 py-3">Total Earning</th>
                </tr>
              </thead>
              <tbody>
                {referralsData.length > 0 ? (
                  referralsData.map((referral, index) => (
                    <tr
                      key={referral.id || index}
                      className="border-b hover:bg-gray-100 text-center md:text-base text-sm"
                    >
                      <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                        {index + 1}
                      </td>
                      <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                        {referral.user_name}
                      </td>
                      <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                         {referral.join_date.split(" ")[0]}
                      </td>
                      <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${Number(referral.balance || 0).toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center p-4 text-gray-500">
                      No referral history found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Referral;
