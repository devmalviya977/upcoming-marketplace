import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import collectionimg1 from "../Assets/Collection/collectionimg.png";
import rectangle from "../Assets/cartdetails/Rectangle 3319.svg";
import likeicon from "../Assets/cartdetails/likeicon.png";
import shareicon from "../Assets/cartdetails/shareicon.png";
import button from "../Assets/cartdetails/button.png";

const NFTDetails = () => {
  const { id } = useParams();
  const nftId = parseInt(id);

  // Sample NFT Data
  const nftData = [
    {
      id: 1,
      title: "Blue Armour",
      creator: "Thesmartguy",
      description: "A futuristic warrior equipped with high-tech blue armor.",
      tokenId: "jkdschiww92992ni&*^$vjg*$8&yiy6#89",
      imageUrl: collectionimg1,
    },
  ];

  const nft = nftData.find((item) => item.id === nftId);
  const [openSection, setOpenSection] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!nft) {
    return <div className="text-white text-center mt-10">NFT Not Found</div>;
  }

  return (
    <div className="flex flex-col lg:flex-row pt-32 justify-between bg-gradient-to-br from-[#06020C] via-[#290E4B] to-[#06020C] text-white min-h-screen ">
      {/* Left Side Content */}
      <div className="flex items-center flex-col mt-10 w-full lg:w-3/4">
        {/* NFT Image with Glow */}
        <div className="relative w-[400px] md:w-[500px]   justify-center flex rounded-sm ">
          <img src={rectangle} className="absolute inset-0  "></img>
          <img
            src={nft.imageUrl}
            alt="NFT"
            className="w-80 rounded-lg relative -mb-28 mt-20 z-10"
          />
        </div>

        {/* Expandable Sections */}
        <div className="mt-40 w-full max-w-3xl bg-opacity-10 backdrop-blur-md rounded-sm ">
          {["About", "Technical Specs", "Listings"].map((section) => (
            <div key={section} className="mb-4">
              <button
                onClick={() =>
                  setOpenSection(openSection === section ? null : section)
                }
                className="w-full flex justify-between p-4 text-lg font-semibold bg-[#28234A] rounded-sm"
              >
                {section}
                <span className="text-gray-400">
                  {openSection === section ? "▲" : "▼"}
                </span>
              </button>
              {openSection === section && (
                <div className="p-4 text-sm text-gray-300 bg-[#1c093a] rounded-lg mt-2">
                  {section === "About" && (
                    <>
                      <p>
                        <strong>Description:</strong> {nft.description}
                      </p>
                      <p>
                        <strong>Token ID:</strong> {nft.tokenId}
                      </p>
                    </>
                  )}
                  {section === "Technical Specs" && (
                    <p>More technical details...</p>
                  )}
                  {section === "Listings" && <p>Listing details here...</p>}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Meet the Creator Section */}
        <div className="mt-10 text-center">
          <h2 className="text-xl font-bold">Meet the creator</h2>
          <div className="mt-4 flex flex-col items-center gap-4">
            <div className="w-14 h-14 bg-gray-400 rounded-full"></div>
            <p className="text-lg font-semibold text-yellow-400">
              {nft.creator}
            </p>
            <p className="text-sm text-gray-300">20 Assets</p>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-full font-transducer mr-24  lg:w-[350px] lg:fixed lg:right-10 lg:top-20 p-6  rounded-lg  mt-10 lg:mt-14">
        {/* Universal Tag */}
        <div className=" text-xs justify-end gap-5 flex flex-row px-2 py-1 rounded-md ">
         <img src={shareicon} alt="" className="w-8" />
         <img src={likeicon} alt="" className="w-8" />
        </div>

        {/* Title & Creator */}
        <h2 className="text-4xl font-extrabold mt-2">Galaxy Habbos - Frank</h2>
        <p className="text-yellow-600 text-2xl"><span className="text-white"> By</span> SandboxGame</p>

        {/* Minted & Character Icons */}
        <div className="flex items-center gap-4 text-sm text-gray-400 mt-3">
          <span>📦 4200 minted</span>
          <span>🎭 Character</span>
        </div>

        {/* Pricing Box */}
        <div className="mt-4 bg-[#919191] bg-opacity-25 p-4 rounded-lg">
          <p className="text-sm text-gray-400">
            🔗 POLYGON | Available from this seller: 1
          </p>
          <div className="mt-2 flex items-center gap-2 text-yellow-500 text-2xl font-bold">
            <span>💰 3.50 SAND</span>
            <span className="text-gray-300 text-sm">1.34 USD</span>
          </div>
          <button className="w-full mt-4  text-white py-2 rounded-lg">
            <img src={button} alt="" />
          </button>
        </div>

        {/* Seller Info */}
        <p className="text-sm text-gray-400 mt-2">
          Listed by <span className="text-blue-500">@Kirritto</span>
        </p>
        
      </div>
    </div>
  );
};

export default NFTDetails;
