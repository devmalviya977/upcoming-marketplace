import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate from react-router-dom
import comingsoon from "../Assets/coming soon/coming-soon.png";
import sentence from "../Assets/coming soon/sentence.png";
import blackrib from "../Assets/hero/blackrib.svg";
import button from "../Assets/coming soon/Group 37.png";

const ComingSoon = () => {
  const navigate = useNavigate(); // Initialize navigate

  // Function to navigate to the homepage
  const goBack = () => {
    navigate("/"); // Goes to the homepage
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center h-[85rem] bg-gradient-animation text-center overflow-hidden">
        <div className="flex flex-col items-center w-full max-w-[60rem]">
          <img
            src={comingsoon}
            alt="coming soon"
            className="w-[80%] md:w-[130%] max-w-[70rem] animate-pulse"
          />
          <img
            src={sentence}
            alt="sentence"
            className="w-[80%] md:w-[130%] max-w-[70rem] mt-4"
          />
        </div>
      </div>

    
    </>
  );
};

export default ComingSoon;
