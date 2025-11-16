import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import img1 from "../Assets/artwork/Mask group.png";
import img2 from "../Assets/artwork/Mask group.png";
import img3 from "../Assets/artwork/Mask group.png";
import img4 from "../Assets/artwork/Mask group.png";
import img5 from "../Assets/artwork/Mask group.png";
import Card from "./Cart";

const artworkData = [
  {
    id: 1,
    image: img1,
    title: "Golden Horizon",
    author: "Alice Brown",
    profileImage: img1,
  },
  {
    id: 2,
    image: img2,
    title: "Abstract Vision",
    author: "Mark Johnson",
    profileImage: img2,
  },
  {
    id: 3,
    image: img3,
    title: "Urban Dreams",
    author: "Sophia Lee",
    profileImage: img3,
  },
  {
    id: 4,
    image: img4,
    title: "Ocean Breeze",
    author: "Chris Wong",
    profileImage: img4,
  },
  {
    id: 5,
    image: img5,
    title: "Golden Horizon",
    author: "Alice Brown",
    profileImage: img5,
  },
];

const TrendingNFTs = () => {
  return (
    <div className="container mx-auto px-6 py-16 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl shadow-lg">
      <h1 className="text-center py-4 text-5xl font-extrabold text-white drop-shadow-lg">
        Flower Gallery
      </h1>

      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        slidesPerView={3} // Show 3 slides at once
        spaceBetween={40} // Space between slides
        modules={[EffectCoverflow, Pagination, Navigation]}
        className="swiper-container"
       
      >
        {artworkData.map((artwork) => (
          <SwiperSlide key={artwork.id} >
            <Card artwork={artwork} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TrendingNFTs;
