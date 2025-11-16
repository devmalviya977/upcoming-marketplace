import React from "react";
import background from "../Assets/artwork/artworktext.png";
import cart from "../Assets/artwork/cart.png";

const ArtWork = () => {
  return (
    <div className="relative w-full min-h-screen flex justify-center items-center">
      {/* Background Text */}
      <img
        src={background}
        alt="Background Text"
        className="absolute top-0 left-10 w-[80%] z-0"
      />

      {/* Grid Layout for Artwork Cards */}
      <div className="relative z-10 grid grid-cols-5 gap-2 mx-24 w-full justify-center">
        <img src={cart} alt="Artwork" className="w-[170px] mt-20 -mb-20" />
        <img src={cart} alt="Artwork" className="w-[170px]" />
        <img src={cart} alt="Artwork" className="w-[170px] -mt-20 mb-20 relative z-20" />
        <img src={cart} alt="Artwork" className="w-[170px]" />
        <img src={cart} alt="Artwork" className="w-[170px] mt-20 -mb-20" />
      </div>
    </div>
  );
};

export default ArtWork;
