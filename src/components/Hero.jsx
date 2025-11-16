import React from "react";
// import blockimg from "../Assets/hero/block img.png";
// import astronautimg from "../Assets/hero/astronote.png";
// import backgroundImage from "../Assets/hero/background.png";
// import gbutton from "../Assets/hero/Gbutton.svg";
// import nbutton from "../Assets/hero/Nbutton.svg";
import blackrib from "../Assets/hero/ribbon.svg";
// import text from "../Assets/hero/textimg.png";
import { useNavigate } from "react-router-dom";
import background from "../Assets/hero/background.jpg";
import TGEbutton from "../Assets/hero/TGE button.svg";
import genesistext from "../Assets/hero/genesis box text.svg";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <>
      {/* Background Section */}
      <section
        className="relative w-full h-screen bg-cover bg-center  xl:-mt-20 bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${background})` }}
      >
        {/* Overlay if needed */}
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 z-0" />

        {/* Centered Content */}
        <div className="relative z-10 flex flex-col items-center justify-center xl:-mt-40 text-white px-4">
          <img
            src={genesistext}
            alt="text"
            className="w-[80%] md:w-[700px]  lg:max-w-[900px] mb-4"
          />
          <img
            src={TGEbutton}
            alt="button"
            onClick={() => console.log("Button Clicked")}
            className="w-[60%] max-w-[300px] cursor-pointer"
          />
        </div>

        {/* Moving Ribbon inside hero at bottom */}
        <div className="absolute bottom-0 left-0 w-full ribbon-container z-10">
          <div className="ribbon-track">
            <img src={blackrib} alt="Ribbon" />
            <img src={blackrib} alt="Ribbon" />
          </div>
        </div>
      </section>
    </>
  );
}

//  return (
//   <div
//     className="relative  bg-cover bg-center text-white flex flex-col justify-center items-center"
//     style={{ backgroundImage: `url(${background})` }}
//   >
//     {/* Centered Content */}
//     <div className="text-center z-10 px-6">
//       <p className="text-sm tracking-widest text-gray-400 mb-2">EXCLUSIVE ACCESS</p>
//       <h1 className="text-5xl md:text-6xl font-extrabold mb-2">GENESIS BOX</h1>
//       <p className="text-md md:text-lg text-gray-300 mb-6">
//         THE ONLY BOX WITH BUILT-IN YIELD MULTIPLIERS
//       </p>
//       <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-full text-white font-bold">
//         TGE on 30th JUNE
//       </button>
//     </div>

//     {/* Purple Moving Ribbon at Bottom */}
//     <div className="absolute bottom-0 w-full overflow-hidden bg-black">
//       <div className="whitespace-nowrap animate-marquee text-purple-400 text-sm py-2 px-4">
//         100,000 $COBX TOKENS PER GENESIS NFT — THE GENESIS ADVANTAGE IS MATHEMATICAL — EARLY ACCESS — TOKEN CLAIM — REVENUE SHARING — 100,000 $COBX TOKENS PER GENESIS NFT
//       </div>
//     </div>

//     {/* Marquee animation styling */}
//     <style>{`
//       @keyframes marquee {
//         0% { transform: translateX(100%); }
//         100% { transform: translateX(-100%); }
//       }
//       .animate-marquee {
//         display: inline-block;
//         animation: marquee 15s linear infinite;
//       }
//     `}</style>
//   </div>
// );
