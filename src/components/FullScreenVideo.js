import React, { useState, useEffect } from "react";

const FullScreenVideo = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black overflow-hidden">
      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center text-white text-xl">
          Loading...
        </div>
      )}

      {/* Video Background */}
      <video
        className="w-full h-full object-cover"
        src="/V3.mp4"
        autoPlay
        loop
        // muted
        playsInline
        controlsList="nodownload"
        onCanPlay={() => setIsLoading(false)}
      />
    </div>
  );
};

export default FullScreenVideo;
