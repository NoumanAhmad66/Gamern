// constants.js
import play from "../assets/Images/cardimg/play.png";
import watch from "../assets/Images/cardimg/watching.png";
import voice from "../assets/Images/cardimg/voice.png";
import signup from "../assets/Images/workcard/signup.png";
import earn from "../assets/Images/workcard/earn.png";
import offer from "../assets/Images/workcard/offer.png";
import opinion from "../assets/Images/workcard/opinion.png";
import task from "../assets/Images/workcard/task.png";
import watch2 from "../assets/Images/workcard/watch.png";
import blog1 from "../assets/Images/Blog/blog1.png";

export const navlinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Blog",
    path: "/blog",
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
export const navbarLinks = [
  {
    title: "Dashboard",
    links: [
      {
        label: "Dashboard",
        icon: "Home",
        path: "/",
      },
      {
        label: "Analytics",
        icon: "ChartColumn",
        path: "/analytics",
      },
      {
        label: "Reports",
        icon: "NotepadText",
        path: "/reports",
      },
    ],
  },
  {
    title: "Customers",
    links: [
      {
        label: "Customers",
        icon: "Users",
        path: "/customers",
      },
      {
        label: "New customer",
        icon: "UserPlus",
        path: "/new-customer",
      },
      {
        label: "Verified customers",
        icon: "UserCheck",
        path: "/verified-customers",
      },
    ],
  },
  {
    title: "Products",
    links: [
      {
        label: "Products",
        icon: "Package",
        path: "/products",
      },
      {
        label: "New product",
        icon: "PackagePlus",
        path: "/new-product",
      },
      {
        label: "Inventory",
        icon: "ShoppingBag",
        path: "/inventory",
      },
    ],
  },
  {
    title: "Settings",
    links: [
      {
        label: "Settings",
        icon: "Settings",
        path: "/settings",
      },
    ],
  },
];

