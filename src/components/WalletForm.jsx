import React from 'react'

const WalletForm = ({ wallet }) => {

  

  return (
    <>
    <div className="mt-4 p-4 rounded-md">
      <label className="text-white block mb-2 text-left">
        Your {wallet} Wallet Address
      </label>
      <input
        type="text"
        placeholder="Enter your wallet address"
        required
         className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600 mb-4"
      />
      <label className="text-white block mb-2 text-left">Amount (Coins)</label>
      <input
        type="number"
        placeholder="Enter amount"
        required
        className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600 mb-4"
      />
      <button className="main-btn w-1/2 mx-auto mt-4 rounded-2xl">Withdraw</button>
    </div>
    
    
    </>
  )
}

export default WalletForm