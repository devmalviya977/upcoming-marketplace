import React from "react";
import text from "../Assets/thrending/blurtext.svg";
import nftcollection from "../Assets/thrending/nftcollection.png";

const NFTSlider = () => {
  return (
    <div className="relative font-transducer pt-20 flex flex-col items-center justify-center">
      {/* Text Image */}
      <div className="flex items-center w-full px-5 md:px-24 justify-center rounded-lg">
        <img src={text} alt="Trending Text" className="w-full" />
      </div>

      {/* NFT Collection Image */}
      <img src={nftcollection} alt="NFT Collection" className="p-24  w-auto" />
    </div>
  );
};

export default NFTSlider;
