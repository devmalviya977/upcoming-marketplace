import React from "react";
import { useNavigate } from "react-router-dom";
import collectionimg1 from "../Assets/Collection/collectionimg.png";

const Card = ({ id, title, price, usdPrice, imageUrl }) => {
  const navigate = useNavigate();

  return (
    <div
      className="relative font-transducer w-[200px] h-[300px] cursor-pointer"
      onClick={() => navigate(`/nft/${id}`)}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        width="250"
        height="400"
        viewBox="0 0 385 501"
        fill="none"
      >
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              style={{ stopColor: "#066587", stopOpacity: 0.8 }}
            />
            <stop
              offset="40%"
              style={{ stopColor: "#999999", stopOpacity: 1.1 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: "#066587", stopOpacity: 0.8 }}
            />
          </linearGradient>
        </defs>
        <path
          d="M0 31C0 13.8792 13.8792 0 31 0H143.927C152.188 0 160.108 3.29779 165.928 9.16134L169.377 12.6354C181.223 24.5703 200.425 24.884 212.655 13.3425L217.835 8.45422C223.588 3.02454 231.2 0 239.111 0H354C371.121 0 385 13.8792 385 31V470C385 487.121 371.121 501 354 501H31C13.8792 501 0 487.121 0 470V31Z"
          fill="url(#gradient1)"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col justify-between items-center p-12">
        <img src={imageUrl} alt={title} className="rounded-lg -mb-56" />
        <div className="text-white w-72 flex justify-between bg-black bg-opacity-15 px-5 py-5 rounded-full items-center">
          <div>
            <h3 className="font-bold text-base">{title}</h3>
          </div>
          <div className="text-right">
            <p className=" text-sm font-transducer">{price} COBOX</p>
            <p className="text-sm text-gray-300">{usdPrice} USD</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const TrendingCollection = () => {
  const cards = [
    {
      id: 1,
      title: "Blue Armour",
      price: "50.06",
      usdPrice: "20.00",
      imageUrl: collectionimg1,
    },
    {
      id: 2,
      title: "Cyber Phantom",
      price: "45.00 ",
      usdPrice: "18.00",
      imageUrl: collectionimg1,
    },
    {
      id: 3,
      title: "Neon Samurai",
      price: "60.00 ",
      usdPrice: "25.00",
      imageUrl: collectionimg1,
    },
    {
      id: 4,
      title: "Neon Samurai",
      price: "60.00 ",
      usdPrice: "25.00",
      imageUrl: collectionimg1,
    },
  ];

  return (
    <div className="">
      <h2 className="text-center font-transducer text-white font-black text-5xl md:text-7xl mb-8">
        Trending Collection
      </h2>
      <div className="flex justify-center items-center gap-8 flex-wrap">
        {cards.map((card) => (
          <Card key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};

export default TrendingCollection;
