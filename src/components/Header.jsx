import React from "react";
import { Link, useLocation } from "react-router-dom";
import blurimg from "../Assets/header/Rectangle 3302.svg";
import connectbutton from "../Assets/hero/connect button.svg";
import hambergericon from "../Assets/hero/hamburger icon.svg";

export default function Header() {
  // Use location hook to get the current route
  const location = useLocation();

  return (
    // <div className="sticky top-0 left-0 w-full pt-5 z-50 -mt-[14rem]">
    //   <header className="relative max-w-[25rem] md:max-w-[25rem] text-lg md:text-2xl mx-auto
    //     shadow-xl rounded-full text-black flex items-center justify-center overflow-hidden mt-10">

    //     {/* Background Image */}
    //     <img
    //       src={blurimg}
    //       alt="Background"
    //       className="absolute inset-0 w-full h-full object-cover z-0"
    //     />
    //     {/* Navigation */}
    //     <nav className="w-full z-10">
    //       <ul className="flex justify-between text-center w-full">
    //         <li
    //           className={`px-7 py-3 text-lg rounded-full transition ${
    //             location.pathname === "/" ? "bg-gray-300 text-black" : "text-white"
    //           }`}
    //         >
    //           <Link to="/" className="font-transducer">
    //             Explore
    //           </Link>
    //         </li>
    //         <li
    //           className={`px-7 py-3 text-lg rounded-full transition ${
    //             location.pathname === "/coming-soon/create" ? "bg-gray-300 text-black" : "text-white"
    //           }`}
    //         >
    //           <Link to="/coming-soon/create" className="font-transducer">
    //             Create
    //           </Link>
    //         </li>
    //         <li
    //           className={`px-7 py-3 text-lg rounded-full transition ${
    //             location.pathname === "/coming-soon/sign-in" ? "bg-gray-300 text-black" : "text-white"
    //           }`}
    //         >
    //           <Link to="/coming-soon/sign-in" className="font-transducer">
    //             Sign In
    //           </Link>
    //         </li>
    //       </ul>
    //     </nav>
    //   </header>
    // </div>
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-end">
        <div className="flex flex-row items-center space-x-4 p-10">
          <button>
            <img src={connectbutton} alt="Connect Wallet" className="h-14" />
          </button>
          <img src={hambergericon} alt="Menu" className="h-14" />
        </div>
      </header>
    </>
  );
}
