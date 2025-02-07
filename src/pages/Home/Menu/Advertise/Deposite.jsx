import { useState } from "react";
import logo from "../../../../assets/Images/withdraw/deposit.png?format=webp"

const Deposite = () => {
   const [amount, setAmount] = useState(0.5);
  const [wallet, setWallet] = useState("FaucetPay");

  // Sample Deposit History Data (Replace with API data)
  const depositHistory = [
    { id: 1, status: "Completed", amount: 10,paymentmethod:"fucet" ,date: "2024-01-30 14:00" },
    { id: 2, status: "Pending", amount: 5,paymentmethod:"fucet", date: "2024-01-29 10:15" },
    { id: 3, status: "Failed", amount: 2, paymentmethod:"fucet" ,date: "2024-01-28 09:30" },
  ];
 


  const handleDeposit = () => {
    console.log(`Depositing ${amount} USD via ${wallet}`);
    // Add API call for deposit
  };
  return (
    <>
    <div className="bg-[#F5F7FB] py-5  md:px-2">
      {/* Deposit Form */}
      <div className="container mx-auto md:px-3 px-4 ">
      <div className="bg-[#222629] p-6 rounded-lg shadow-md mb-6 flex flex-col">
        <h2 className="text-lg font-bold text-white mb-4">Deposit Funds</h2>
        <div className="grid grid-cols-1 md:grid-cols-2  items-center" >
        <div className="items-center text-left">
        {/* Amount Input */}
        <div className="mb-4">
          <label className="block text-white">Amount (Minimum 0.5 USD)</label>
          <div className="flex items-center mt-1">
          <input
        type="number"
        min="0.5"
            step="0.000001"
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value))}
       
      
        className="w-full p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 shadow-md text-slate-600"
      />
           
          </div>
        </div>

        {/* Wallet Selection */}
        <div className="mb-4">
          <label className="block text-white">Select Wallet</label>
          <select
            className="w-full p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 shadow-md text-slate-600 mt-1"
            value={wallet}
            onChange={(e) => setWallet(e.target.value)}
          >
            <option value="FaucetPay">FaucetPay</option>
            <option value="Payeer">Payeer</option>
            <option value="DirectWallet">DirectWallet</option>
          </select>
        </div>

        {/* Deposit Button */}
        <button
          onClick={handleDeposit}
          className="main-btn w-[40%] mx-auto mt-4 rounded-xl"
        >
          Deposit
        </button>
        </div>
        <div className="lg:flex justify-center mt-5 md:mt-0 hidden">
        <img 
        src={logo}
        alt="Hero Illustration"
        className="max-w-full lg:h-[15rem] h-full transition-all duration-500 ease-in-out"
        loading="lazy"
         />
        </div>
        </div>
      </div>
      </div>
      

      {/* Deposit History */}
      <div className="container mx-auto md:px-3 px-4">
      <h2 className="md:text-2xl text-lg font-bold text-gray-900 mb-4 ml-1">Deposit History</h2>
      <div className="bg-white shadow-lg shadow-[#0e23e36c]  rounded-lg overflow-hidden border-b-4  border-[#2f8f02]">
        <div className="relative overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-white">
          <thead className="border-b md:text-xl text-xs bg-gray-900 text-center">
            <tr>
              <th scope="col" className="md:px-6 px-3 py-3">ID</th>
              <th scope="col" className="md:px-6 px-3 py-3">Status</th>
              <th scope="col" className="md:px-6 px-3 py-3">Amount</th>
              <th scope="col" className="md:px-6 px-3 py-3">Payment Method</th>
              <th scope="col" className="md:px-6 px-3 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {depositHistory.map((deposit) => (
              <tr key={deposit.id} className="border-b text-center md:text-xl text-xs ">
                 <th scope="row" className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                 {deposit.id}
                </th>
                <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">{deposit.status}</td>
                <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">{deposit.amount} USD</td>
                <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">{deposit.paymentmethod} USD</td>
                <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">{deposit.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
      </div>
      
    </div>
    </>
  )
}

export default Deposite