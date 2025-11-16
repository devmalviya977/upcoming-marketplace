// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Explore from "./Pages/Explore";
import Create from "./Pages/Create";
import SignIn from "./Pages/SignIn";
import NFTDetails from "./Pages/NFTDetails";
import FullScreenVideo from "./components/FullScreenVideo.js";
import ComingSoon from "./components/ComingSoon.jsx";

function App() {
  return (
    <div className="">
      <Router>
        <Header/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/create" element={<Create />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/nft/:id" element={<NFTDetails />} />
          <Route path="/marketplace" element={<FullScreenVideo />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="/coming-soon/explore" element={<ComingSoon />} />
          <Route path="/coming-soon/create" element={<ComingSoon />} />
          <Route path="/coming-soon/sign-in" element={<ComingSoon />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
