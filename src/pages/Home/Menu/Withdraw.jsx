
import WalletForm from "../../../components/WalletForm"
import { withdrawMethods, withdrawNotes } from "../../../constants"
import { useState } from "react";

const Withdraw = () => {

  const [openWallet, setOpenWallet] = useState(null);

  // Sample Deposit History Data (Replace with API data)
  const depositHistory = [
    { id: 1, status: "Completed", amount: 10,paymentmethod:"fucet" ,date: "2024-01-30 14:00" },
    { id: 2, status: "Pending", amount: 5,paymentmethod:"fucet", date: "2024-01-29 10:15" },
    { id: 3, status: "Failed", amount: 2, paymentmethod:"fucet" ,date: "2024-01-28 09:30" },
  ];

  // Toggle form function
  const toggleForm = (walletName) => {
    setOpenWallet(openWallet === walletName ? null : walletName);
  };

  return (
    <>
    <div className="bg-[#F5F7FB] md:py-5 pb-5   md:px-2">
      <section className="md:mx-2">
            <div className="container mx-auto md:px-3  text-center ">
                      <div className="flex md:py-11">
                      <div className="w-full relative bg-[#222629]  flex flex-col justify-center  py-5 px-3 md:rounded-md rounded-b-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] md:mt-5">
                       <h2 className="text-white md:text-start text-center md:mb-0 mb-3">
                        NOTES
                       </h2>
                       <div>
                        {withdrawNotes.map((data , index) =>(
                          <div key={index}>
                          <div className="flex  gap-4">
                          <li className="text-slate-400 text-start">
                            {data.note}
                            </li>
                          </div>
                          </div>
                        ))}
                       </div>
                      </div>
                      </div>
                    </div>
      </section>
      
      <section className="md:mx-2 md:mt-0 md:mb-0 mb-5">
  <div className="container mx-auto md:px-3 px-4 text-center">
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 md:gap-12 gap-10 md:py-8 items-start"
    >
      {withdrawMethods.map((data, index) => (
        <div
          key={index}
          className="bg-[#222629] py-5 px-4 rounded-md shadow-[#0e23e36c] shadow-xl 
                     hover:-translate-y-3 transition-all duration-700 ease-in-out 
                     cursor-pointer border-b-4 border-[#2f8f02] mt-5 lg:mt-0"
        >
          {/* Wallet Info */}
          <div className="flex gap-x-4">
            
            <img
              className="h-20 w-20 object-contain rounded"
              src={data.image}
              alt={data.name}
              loading="lazy"
            />
           
            <div className="flex flex-col text-start">
              <h2 className="mb-0 text-white text-lg">{data.name}</h2>
              <h3 className="text-slate-400 mb-0 text-sm">
                {data.description}
              </h3>
              <h3 className="text-slate-400 text-sm">{data.minAmount}</h3>
            </div>
          </div>

          {/* Withdraw Button */}
          <button
            onClick={() => toggleForm(data.name)}
            className="main-btn mx-auto rounded-2xl mt-5 md:w-[70%] w-full text-white"
          >
            {openWallet === data.name ? "Close Form" : data.button}
          </button>

          {/* Wallet Form (Expands Only Inside the Clicked Card) */}
          <div
            className={`transition-all duration-500 overflow-hidden ${
              openWallet === data.name ? "max-h-[500px] mt-4" : "max-h-0"
            }`}
          >
            {openWallet === data.name && <WalletForm wallet={data.name} />}
          </div>
        </div>
      ))}
    </div>
  </div>
      </section>
   {/* withdrawhistroy tabel */}
   <div className="container mx-auto md:px-3 px-4">
   <h2 className="md:text-2xl text-lg font-bold text-gray-900 mb-4 ml-1">Withdraw History:</h2>
  <div className="bg-white shadow-lg shadow-[#0e23e36c]  rounded-lg overflow-hidden border-b-4  border-[#2f8f02]">
    
    {/* Ensure table is scrollable */}
    <div className="relative overflow-x-auto">
    <table className="w-full text-sm text-left rtl:text-right text-white">
        <thead className="border-b  md:text-base text-sm bg-gray-900 text-center">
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
            <tr key={deposit.id} className="border-b  text-center md:text-base text-sm">
              <th scope="row" className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                {deposit.id}
              </th>
              <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">{deposit.status}</td>
              <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">{deposit.amount} USD</td>
              <td className="md:px-6 px-3 py-4 whitespace-nowrap text-sm text-gray-500">{deposit.paymentmethod}</td>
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

export default Withdraw