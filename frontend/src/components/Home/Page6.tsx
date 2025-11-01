"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";

const ReelSection: React.FC = () => {
  const reels = [
    // { src: "/videos/reel1.mp4", link: "/blogs" },
    { src: "/videos/reel2.mp4", link: "/blogs" },
    { src: "/videos/reel3.mp4", link: "/blogs" },
    { src: "/videos/reel4.mp4", link: "/blogs" },
    { src: "/videos/reel5.mp4", link: "/blogs" },
  ];

  return (
    <section className="w-full mt-20 mb-20 bg-white px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 text-center md:text-left">
        <h1 className="text-2xl sm:text-3xl md:text-5xl lg:ml-30 cinzel-text brown-text flex items-center gap-3 text-center md:text-left">
          <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
          Our Reels & Stories
        </h1>
      </div>

      {/* Grid of Reels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center w-full">
        {reels.map((reel, index) => {
          const videoRef = React.createRef<HTMLVideoElement>();

          const handleMouseEnter = () => {
            if (videoRef.current) {
              videoRef.current.play();
              videoRef.current.muted = false;
            }
          };

          const handleMouseLeave = () => {
            if (videoRef.current) {
              videoRef.current.pause();
              videoRef.current.muted = true;
              videoRef.current.currentTime = 0; // optional: reset to start
            }
          };

          return (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-lg group bg-black w-full max-w-[300px] xl:max-w-[220px] aspect-[9/16] cursor-pointer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* 🎞️ Video */}
              <video
                ref={videoRef}
                src={reel.src}
                loop
                playsInline
                preload="metadata"
                muted
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              ></video>

              {/* Gradient Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4">
                <Link href={reel.link}>
                  <p className="text-xs text-yellow-300 hover:underline cursor-pointer transition-colors duration-300">
                    Watch more &gt;
                  </p>
                </Link>
              </div>

              {/* Play Button Overlay */}
              {/* <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                <div className="bg-black/50 rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-500">
                  <FaPlay className="w-6 h-6 text-white" />
                </div>
              </div> */}

              {/* Border Glow on Hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-yellow-400 transition-all duration-500 pointer-events-none"></div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ReelSection;
