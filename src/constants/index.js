// constants.js
import play from "../assets/Images/cardimg/play.png?format=webp";
import watch from "../assets/Images/cardimg/watching.png?format=webp";
import voice from "../assets/Images/cardimg/voice.png?format=webp";
import signup from "../assets/Images/workcard/signup.png?format=webp";
import earn from "../assets/Images/workcard/earn.png?format=webp";
import offer from "../assets/Images/workcard/offer.png?format=webp";
import opinion from "../assets/Images/workcard/opinion.png?format=webp";
import task from "../assets/Images/workcard/task.png?format=webp";
import watch2 from "../assets/Images/workcard/watch.png?format=webp";
import bonus from "../assets/Images/dashboard/bonus.png?format=webp";
import faucet from "../assets/Images/dashboard/faucet.png?format=webp";
import games from "../assets/Images/dashboard/games.png?format=webp";
import offers from "../assets/Images/dashboard/offers.png?format=webp";
import ptc from "../assets/Images/dashboard/ptc.png?format=webp";
import referral from "../assets/Images/dashboard/referral.png?format=webp";
import survey from "../assets/Images/dashboard/survey.png?format=webp";
import bitcoin from "../assets/Images/withdraw/bitcoin.png?format=webp";
import cwallet from "../assets/Images/withdraw/cwallet.png?format=webp";
import faucet1 from "../assets/Images/withdraw/faucetpay.webp";
import payeer1 from "../assets/Images/withdraw/payeer1.png?format=webp";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { FaBitcoin } from "react-icons/fa6";
import { FaBuysellads,FaUser } from "react-icons/fa";
import { MdLeaderboard } from "react-icons/md";
import { PiHandWithdrawFill } from "react-icons/pi";
import { MdOutlineSupportAgent } from "react-icons/md";
import { MdAccountBalanceWallet } from "react-icons/md";
import { SlEnergy } from "react-icons/sl";
import { FaUsers } from "react-icons/fa6";
import { FaHandHoldingDollar } from "react-icons/fa6";

export const navlinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Blog",
    path: "/articles",
  },
  {
    label: "Contact",
    path: "/contact",
  },
  {
    label: "About Us",
    path: "/about-us",
  },
];
export const footerlinks =[
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Privacy Policy",
    path: "/privacy-policy",
  },
  {
    label: "Blog & Earning Guide",
    path: "/blog",
  },
  {
    label: "Customer Support",
    path: "/contact",
  },

]
export const cardDataPayoff = [
  {
    title: "Play and Win",
    description:
      "Dive into fun and engaging online games and get rewarded with crypto.",
    image: play,
  },
  {
    title: "Get Paid for Watching",
    description:
      "Earn rewards by watching videos, shopping at your favorite stores, or exploring thrilling new services.",
    image: watch,
  },
  {
    title: "Share Your Voice",
    description:
      "Review popular products and businesses, and transform your opinions into real cryptocurrency earnings.",
    image: voice,
  },
];
export const howworkCardData = [
  {
    title: "Sign Up",
    description: "Create an account, log in, and begin your journey.",
    image: signup,
  },
  {
    title: "Play Games & Collect Rewards",
    description: "Enjoy fun mobile or desktop games and earn Coins as rewards.",
    image: earn,
  },
  {
    title: "Complete Tasks",
    description: "Finish tasks, level up, and gain reward points.",
    image: task,
  },
  {
    title: "Explore Offers",
    description:
      "Take advantage of quick offers to boost your daily Bitcoin earnings.",
    image: offer,
  },
  {
    title: "Share Your Thoughts",
    description:
      "Participate in surveys and earn thousands of Coins every day.",
    image: opinion,
  },
  {
    title: "Watch and Earn",
    description: "Watch videos to effortlessly collect Coins.",
    image: watch2,
  },
];
export const faqs = [
  {
    question: "How much can I earn on Gamearn?",
    answer:
      "Your earnings on Gamearn depend on your activity. By completing tasks, playing games, watching videos, and completing surveys, you can accumulate significant rewards. Active users can boost their earnings by participating daily.",
    isAccordionOpen: true,
  },
  {
    question: "What is the minimum withdrawal limit on Gamearn?",
    answer:
      "The minimum withdrawal limit varies based on the cryptocurrency you choose. Typically, you can withdraw your earnings once you accumulate enough Coins equivalent to $3 for certain cryptocurrencies like DOGE and $5 for Bitcoin.",
    isAccordionOpen: false,
  },
  {
    question: "Is Gamearn free to use?",
    answer:
      "Yes, Gamearn is completely free to join and use. There are no hidden charges or subscription fees required to start earning rewards.",
    isAccordionOpen: false,
  },
  {
    question: "Does Gamearn have a referral program?",
    answer:
      "Absolutely! Gamearn offers a rewarding referral program where you can earn bonuses by inviting your friends to join. Share your referral link to increase your earnings.",
    isAccordionOpen: false,
  },
  {
    question: "Is Gamearn supported in my country?",
    answer:
      "Gamearn is available in most countries worldwide. However, certain features may be restricted depending on local regulations. Check the terms and conditions to confirm availability in your region.",
    isAccordionOpen: false,
  },
  {
    question: "Is Gamearn a Bitcoin faucet?",
    answer:
      "Gamearn is more than a Bitcoin faucet. It provides multiple ways to earn cryptocurrencies like Bitcoin, DOGE, and LTC by completing tasks, playing games, and engaging in activities beyond simple faucet claims.",
    isAccordionOpen: false,
  },
];

export const menuitem = [
  {
    title: "Dashboard",
    icon: TbLayoutDashboardFilled,
    link: "/user/dashboard"  //
  },
  {
    title: "Earn",
    icon: FaBitcoin,
    subItems: [
      { title: "Daily Bonus", link: "/user/daily-bonus" , image:bonus , Linklabel:"Complete Quest & Earn Bonus Coins", label: "QUESTS"},
      { title: "Faucet", link: "/user/faucet" , image:faucet , Linklabel:"Earn Every One Hour"  ,label: "Lets Together"},
      { title: "Tasks", link: "/user/tasks" , image:task , Linklabel:"Take Survey & Earn Coins" , label: "Daily Adventure"},
      { title: "PTC", link: "/user/ptc" , image:ptc , Linklabel:"View Short Ads & Earn Coins"  ,label: "Paid To Click"},
      { title: "Surveys", link: "/user/surveys" , image:survey , Linklabel:"Take Survey & Earn Coins"  ,label: "Market Research"},
      { title: "Games", link: "/user/games" , image: games  , Linklabel:"Play & Win Coins" ,label: "Enjoy All Games"},
      { title: "Offers", link: "/user/offers" , image:offers , Linklabel:"Complete Offers & Earn Coins"  ,label: "Install Games & App"},
      { title: "Referral", link: "/user/referral" ,image:referral  , Linklabel:"Earn 40%"  ,label: "Spread The World"},
    ],
  },
  {
    title: "Leaderboard",
    icon: MdLeaderboard,
    link: "/user/leaderboard" 
  },
  {
    title: "Withdraw",
    icon: PiHandWithdrawFill,
    link: "/user/withdraw" //
    
  },
  {
    title: "Advertise",
    icon: FaBuysellads,
    subItems: [
      { title: "Deposit", link: "/user/deposit" },
      { title: "PTC Ads", link: "/user/ptc-ads" },
      { title: "Create Task", link: "/user/create-task" }
    ],
  },
  {
    title: "Help & Support",
    icon: MdOutlineSupportAgent,
    subItems: [
      { title: "Live Support", link: "/live-support" },
      { title: "Contact Us", link: "/contact" },
      { title: "Faqs", link: "/#faqs" },
      { title: "Help Articles", link: "/articles" },
    ],
  },
  {
    title: "Settings",
    icon: FaUser,
  }
];

export const useraccount =[
  {
    title: "My Account",
    link: "/user/profile",
  },
  {
    title: "Logout",
    link: "/user/logout",
  },

]
// user detail
export const userDetails =[
  {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+1 123 456 7890",
    address: "123 Main St, Anytown, USA",
    dob: "1990-01-01",
    joined: "2022-01-01",
  },
]

export const dashboardStats = [
  { title: "Account Balance", value: "0 Token" , icon: FaHandHoldingDollar },
  { title: "Advertiser Balance", value: "0 Token" , icon: MdAccountBalanceWallet},
  { title: "Energy", value: 0 , icon: SlEnergy },
  { title: "Referrals", value: 0 , icon: FaUsers },
];

// withdraw Notes

export const withdrawNotes = [
  {
    note: "Please make sure you have enough Coins in your account before withdrawing.",
  },
  {
    note: "Withdrawal requests are subject to review and may be declined.",
  },
  {
    note: "Please provide your bank details and account number when submitting your withdrawal request.",
  },
  {
    note: "Please note that withdrawals may take up to 24 hours to process.",
  },
  {
    note: "Please be aware that withdrawals are subject to change, and we may require additional information or documents to process your request.",
  },
  {
    note: "Please contact our support team for any questions or concerns.",
  },
  {
    note: "Gamearn reserves the right to refuse withdrawals that are deemed inappropriate or illegal.",
  },
];

// Deposite Method

export const withdrawMethods = [

  {
    name: "DirectWallet",
    description: "Withdraw to Cwallet wallet",
    minAmount:   "Minimum Amount 50000  Tokens ",
    image: cwallet,
    button:"Withdraw to Withdraw to Direct Wallet"
  },
  {
    name: "Payeer",
    description: "Withdraw to Payeer Account",
    minAmount:   "Minimum Amount 25000  Tokens ",
    image : payeer1,
    button:"Withdraw to Withdraw to Payeer"
  },
  {
    name: "FaucetPay",
    description: "Withdraw to FaucetPay Wallet",
    minAmount : "Minimum Amount  6000  Tokens ",
    image : faucet1,
    button:"Withdraw to Withdraw to FaucetPay"
  },
  {
    name: "Bitcoin",
    description: "Withdraw to Bitcoin Wallet",
    minAmount : "Minimum Amount  5000  Tokens ",
    image : bitcoin,
    button:"Withdraw to Withdraw to Bitcoin"
  },
 ];




