/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable prefer-const */
// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React from "react";
// import Link from "next/link";
// import Taj from "../../../public/Images/Blog/Cover.png";

// import "swiper/css";
// import "swiper/css/pagination";

// import { Swiper, SwiperSlide, useSwiper } from "swiper/react";


// // import { Swiper, SwiperSlide, useSwiper } from "swiper/react";

// import Image from "next/image";

// import Img1 from "../../../public/Images/Blog/Section2/1.png";
// import Img2 from "../../../public/Images/Blog/Section2/2.png";
// import Img3 from "../../../public/Images/Blog/Section2/3.png";
// import Img4 from "../../../public/Images/Blog/Section2/4.png";
// import Img5 from "../../../public/Images/Blog/Section2/5.png";
// import Img6 from "../../../public/Images/Blog/Section2/6.png";
// import Img7 from "../../../public/Images/Blog/Section2/7.png";
// import Img8 from "../../../public/Images/Blog/Section2/8.png";
// import Img9 from "../../../public/Images/Blog/Section2/9.png";
// import Img10 from "../../../public/Images/Blog/Section2/10.png";
// import Page6 from "@/components/Home/Page6";

// // Dummy data
// const images = [

//   { src: Img1, title: "Adventurous Travellers’ Moments", link: "See More" },
//   { src: Img2, title: "Adventurous Travellers’ Moments", link: "See More" },
//   { src: Img3, title: "Nature and Green Serenity", link: "See More" },
//   { src: Img4, title: "Tribal Art Sketch Diaries", link: "See More" },
//   { src: Img5, title: "Cultural Flags Celebration", link: "See More" },
//   { src: Img6, title: "Creative Design Templates", link: "See More" },
//   { src: Img7, title: "Cozy Rustic Café Vibes", link: "See More" },
//   { src: Img8, title: "Community and Common Spaces", link: "See More" },
//   { src: Img9, title: "Community and Common Spaces", link: "See More" },
//   { src: Img10, title: "Community and Common Spaces", link: "See More" },

// ];

// // 🔹 Custom Swiper Navigation
// // const CustomNav = () => {
// //   const swiper = useSwiper();

// //   return (
// //     <div className="flex justify-between items-center absolute top-1/2 w-full px-2 sm:px-4 md:px-6 -translate-y-1/2 z-20">
// //       {/* Prev */}
// //       <button
// //         aria-label="Previous slide"
// //         onClick={() => swiper.slidePrev()}
// //         className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-lg 
// //         flex items-center justify-center transition-all duration-300"
// //       >
// //         <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rotate-180" viewBox="0 0 56.898 91">
// //           <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
// //         </svg>
// //       </button>

// //       {/* Next */}
// //       <button
// //         aria-label="Next slide"
// //         onClick={() => swiper.slideNext()}
// //         className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-lg 
// //         flex items-center justify-center transition-all duration-300"
// //       >
// //         <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" viewBox="0 0 56.898 91">
// //           <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
// //         </svg>
// //       </button>
// //     </div>
// //   );
// // };


// const Page = () => {
//   const CustomNav = () => {
//     const swiper = useSwiper();
//     return (
//       <div className="flex justify-between items-center absolute top-1/3 w-full px-2 sm:px-4 md:px-6 -translate-y-1/2 z-20">
//         {/* Prev */}
//         <button
//           aria-label="Previous slide"
//           onClick={() => swiper.slidePrev()}
//           className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-md flex items-center justify-center transition"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rotate-180" viewBox="0 0 56.898 91">
//             <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
//           </svg>
//         </button>

//         {/* Next */}
//         <button
//           aria-label="Next slide"
//           onClick={() => swiper.slideNext()}
//           className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-md flex items-center justify-center transition"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" viewBox="0 0 56.898 91">
//             <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
//           </svg>
//         </button>
//       </div>
//     );
//   };

//   return (
//     <>
//       {/*  Banner Section */}
//       <div
//         className="relative h-[400px] sm:h-[500px] md:h-[600px] bg-cover bg-center"
//         style={{
//           backgroundImage: `url(${Taj.src})`,
//         }}
//       >
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/25"></div>

//         {/* Content */}
//         {/* <div className="absolute inset-0 flex flex-col justify-end sm:px-10 ">
//           <div className="flex ml-20 items-center gap-4 mb-0 pb-5">
//             <span className="block mb-12 w-10 sm:w-16 md:w-20 h-[2px] bg-white"></span>
//             <h1 className="text-1xl sm:text-2xl cinzel-text md:text-3xl lg:text-4xl text-white leading-snug">
//               📰 Local tales, <br />  “Travel guides, and community updates”
//             </h1>

//             <div className=" ml-auto w-fit px-4 py-2 light-brown-bg text-gray-800 rounded shadow text-lg sm:text-xl">
//               <Link href="/" className="text-gray-700 hover:text-white">
//                 Home
//               </Link>{" "}
//               &nbsp;/&nbsp;
//               <span className="brown-text">Blogs</span>
//             </div>
//           </div>
//         </div> */}

//       </div>


// {/* blog-Page1 */ }
// <section className="bg-white py-16 px-[5%]">
//   {/* Heading */}
//   <div className="text-center mb-12">
//     <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-gray-800 relative inline-block">
//       <span className="relative z-10">LATEST STORY</span>
//       <span className="absolute left-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
//       <span className="absolute right-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
//     </h2>
//   </div>

//   {/* Content Grid */}
//   <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
//     {/* Image */}
//     <div className="w-full">
//       <img
//         src="/Images/Blog/c.png"
//         alt="Travel Inspiration"
//         className="w-full h-[300px] sm:h-[400px] object-cover rounded-lg shadow-lg"
//       />
//     </div>

//     {/* Text Content */}
//     <div className="text-left">
//       <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-4 leading-snug">
//         — BEST PLACES TO VISIT IN OCTOBER IN INDIA FOR A RELAXING ESCAPE
//       </h3>
//       <p className="text-gray-600 mb-3 text-sm sm:text-base">
//         Theme: <span className="font-semibold">Travel Inspiration</span>
//       </p>
//       <p className="text-gray-700 mb-6 text-sm sm:text-base leading-relaxed">
//         October is one of the best times to slow down. With pleasant weather
//         and fewer crowds, it is perfect for planning a quiet vacation to one
//         of the best October travel destinations in India. From the coastlines
//         to the mountains, explore hidden gems and enjoy a peaceful getaway.
//       </p>

//       {/* Button */}
//       <Link href="/Contact" className="brown-bg hover:bg-yellow-800 text-white px-6 py-3 rounded-md text-sm sm:text-base font-semibold shadow-md transition" >
//         {/* <button className="brown-bg hover:bg-yellow-800 text-white px-6 py-3 rounded-md text-sm sm:text-base font-semibold shadow-md transition"> */}
//         Join Us
//         {/* </button> */}
//       </Link>
//     </div>
//   </div>
// </section>

// {/* Blog Page2 */ }
// {/* <section className="w-full min-h-screen bg-white px-6 py-12 relative">

        // <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
        //   <h1 className="text-2xl sm:text-3xl md:text-5xl lg:ml-30 cinzel-text flex items-center gap-3 text-center md:text-left">
        //     <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
        //     Our Blogs
        //   </h1>
        //   <h3 className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl sm:max-w-2xl text-center md:text-left">
        //     In just 3 months, travellers have rated us <span className="font-semibold">4.9★</span> and{" "}
        //     <span className="font-semibold">71%</span> of guests are repeat customers.
        //   </h3>
        // </div>


//         <Swiper
//           grabCursor={true}
//           loop={true}
//           centeredSlides={true}
//           slidesPerView={"auto"}
//           spaceBetween={30}
//           pagination={{ clickable: true }}
//           className="w-full max-w-[1540px] h-[480px] border-0 relative"
//         >
//           {images.map((item, index) => (
//             <SwiperSlide
//               key={index}
//               className="!w-[250px] sm:!w-[400px] md:!w-[450px] lg:!w-[600px] relative overflow-hidden shadow-lg bg-white"
//             >

//               <div className="w-full h-[280px] sm:h-[350px] md:h-[420px] relative">
//                 <Image
//                   src={item.src}
//                   alt={item.title}
//                   fill
//                   className="object-cover"
//                 />
//               </div>


//               <div className="absolute bottom-5  right-0 bg-white backdrop-blur-md px-4 py-2 text-right shadow-xl/20 ">
//                 <h2 className="text-base sm:text-lg font-semibold text-gray-800">
//                   {item.title}
//                 </h2>
//                 <p className="text-sm text-yellow-700 cursor-pointer">
//                   {item.link}
//                 </p>
//               </div>
//             </SwiperSlide>
//           ))}

//           <CustomNav />
//         </Swiper>
//       </section> */}

//       {/* Destinations */}
//       {/* <section className="w-full mb-20 bg-white px-6 py-12">

//         <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
//           <h1 className="text-2xl uppercase lg:ml-40 sm:text-3xl md:text-5xl cinzel-text flex items-center gap-3 text-center md:text-left">
//             <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
//             Blog & Experiences
//           </h1>
//           <h3 className="text-sm mr-10 sm:text-base md:text-lg text-gray-600 max-w-xl sm:max-w-2xl text-center md:text-left">
//             Activities, workshops, and cultural immersion you can enjoy during your stays. Dive into scenic visuals of the place, people, and homestays. Explore seasonal events, tribal festivals, and unique cultural programs.
//           </h3>
//         </div>

//         <div className="flex flex-col md:flex-row justify-center items-center gap-6">
//           {images.map((item, index) => (
//             <div
//               key={index}
//               className="w-full md:w-1/3 relative rounded-lg shadow-lg overflow-hidden"
//             >
//               <div className="w-full h-64 md:h-80 relative">
//                 <Image
//                   src={item.src}
//                   alt={item.title}
//                   fill
//                   className="object-cover"
//                 />
//               </div>

//               <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-2 rounded shadow">
//                 <h2 className="text-sm md:text-base font-semibold text-gray-800">{item.title}</h2>
//                 <p className="text-xs text-yellow-700 cursor-pointer">{item.link}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section> */}


//       <section className="w-full mt-8 mb-12 bg-white px-4 sm:px-6 py-10 relative ">
//         {/* Top Heading */}

//         <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 text-center md:text-left">
//           <h1 className="text-2xl sm:text-3xl md:text-5xl lg:ml-30 cinzel-text brown-text flex items-center gap-3 text-center md:text-left">
//             <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
//             Events and Enjoyment
//           </h1>
//         </div>

//         {/* Swiper */}
//         <Swiper
//           grabCursor
//           loop
//           slidesPerView={"auto"}
//           spaceBetween={16}
//           className="w-full max-w-[1500px] h-[340px] sm:h-[200px] md:h-[380px] relative "
//         >
//           {images.map((item, index) => (
//             <SwiperSlide
//               key={index}
//               className="!w-[400px] sm:!w-[280px] md:!w-[270px] lg:!w-[260px] relative overflow-hidden rounded-lg shadow-md bg-white mb-10"
//             >
//               {/* Image */}
//               <div className="w-full h-[250px] sm:h-[270px] md:h-[300px] relative">
//                 <Image src={item.src} alt={item.title} fill className="object-cover" />
//               </div>
//               {/* Text */}
//               <div className="p-3">
//                 <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-1 line-clamp-2">
//                   {item.title}
//                 </h2>
//                 {/* <p className="text-xs sm:text-sm text-yellow-700 cursor-pointer">
//                   {item.link}
//                 </p> */}
//               </div>
//             </SwiperSlide>
//           ))}
//           {/* Custom Nav */}
//           <CustomNav />
//         </Swiper>
//       </section>


//       <Page6 />


//     </>
//   );
// };

// export default Page;







"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Taj from "../../../public/Images/Blog/Cover.png";

import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

// Custom Swiper Navigation Buttons
const CustomNav = () => {
  const swiper = useSwiper();
  return (
    <div className="flex justify-between items-center absolute top-1/2 w-full px-1 sm:px-3 -translate-y-1/2 z-20">
      <button
        aria-label="Previous slide"
        onClick={() => swiper.slidePrev()}
        className="w-10 h-10 sm:w-12 sm:h-12 bg-white/60 hover:bg-white/90 rounded-full shadow-md flex items-center justify-center transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 rotate-180"
          viewBox="0 0 56.898 91"
        >
          <path
            d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z"
            transform="translate(56.898) rotate(90)"
            fill="#fff"
          />
        </svg>
      </button>
      <button
        aria-label="Next slide"
        onClick={() => swiper.slideNext()}
        className="w-10 h-10 sm:w-12 sm:h-12 bg-white/60 hover:bg-white/90 rounded-full shadow-md flex items-center justify-center transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          viewBox="0 0 56.898 91"
        >
          <path
            d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z"
            transform="translate(56.898) rotate(90)"
            fill="#fff"
          />
        </svg>
      </button>
    </div>
  );
};

// Reel Data
const reels = [
  {
    video: "/videos/reel1.mp4",
    title: "Promotional Blog",
    tagline: "Budget-friendly homestays with stunning views",
  },
  {
    video: "/videos/reel2.mp4",
    title: "Promotional Blog",
    tagline: "Authentic stays, local culture, unforgettable memories",
  },
  {
    video: "/videos/reel3.mp4",
    title: "Promotional Blog",
    tagline: "Escape city chaos, relax in homestays",
  },
  {
    video: "/videos/reel4.mp4",
    title: "Promotional Blog",
    tagline: "Discover peaceful homestays for nature lovers",
  },
  {
    video: "/videos/reel5.mp4",
    title: "Promotional Blog",
    tagline: "Fresh homemade meals, warm personalised service",
  },
  {
    video: "/videos/reel6.mp4",
    title: "Promotional Blog",
    tagline: "IPL view at Ghotul",
  },
  {
    video: "/videos/reel7.mp4",
    title: "Ghotul Vibes",
    tagline: "A Normal Day At Ghotul",
  },
  {
    video: "/videos/reel8.mp4",
    title: "Nights At Ghotul",
    tagline: "Some nights at Ghotul aren't about sleep",
  },
  {
    video: "/videos/reel9.mp4",
    title: "Game Time At Ghotul",
    tagline: "The Chaos. The Confidence. The Cluelessness",
  },
  {
    video: "/videos/reel10.mp4",
    title: "Ghotul - Tribal Culture",
    tagline: "At ghotulstays you'll never feel alone",
  },
  {
    video: "/videos/reel11.mp4",
    title: "Art Of Ghotul",
    tagline: "Where every story finds a home",
  },
  {
    video: "/videos/reel12.mp4",
    title: "Memories With Guests",
    tagline: "Memorable day with our bike rider guests",
  },
  {
    video: "/videos/reel13.mp4",
    title: "Fastival Time",
    tagline: "When the ziro tribe gathers at Ghotul, the festival starts a day early",
  },
  {
    video: "/videos/reel14.mp4",
    title: "Game - Dumb Charades",
    tagline: "Silent guesses, loud enjoyments, stronger connections",
  },
  {
    video: "/videos/reel15.mp4",
    title: "Guests Bonding At Ghotul",
    tagline: "Every guest leaves a little piece of their behind-and takes a bit og Ghotul with them",
  },
  {
    video: "/videos/reel16.mp4",
    title: "Game ON, Smiles ON",
    tagline: "Moments of fun, memories for lifetime",
  },
  {
    video: "/videos/reel17.mp4",
    title: "Game Night Vibes",
    tagline: "POV - Laughter louder in groups",
  },
  {
    video: "/videos/reel18.mp4",
    title: "Strangers Come Together Every Day",
    tagline: "They are about the people you meet and the stories you share",
  },
];


const BlogPage = () => {
  return (
    <>
      {/* Banner */}
      <div
        className="relative h-[400px] sm:h-[500px] md:h-[600px] bg-cover bg-center"
        style={{ backgroundImage: `url(${Taj.src})` }}
      >
        <div className="absolute inset-0 bg-black/25"></div>
      </div>

      {/* Featured Story Section */}
      <section className="bg-white py-16 px-[5%]">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-gray-800 relative inline-block">
            <span className="relative z-10">LATEST STORY</span>
            <span className="absolute left-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
            <span className="absolute right-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="w-full">
            <img
              src="/Images/Blog/c.png"
              alt="Travel Inspiration"
              className="w-full h-[300px] sm:h-[400px] object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div className="text-left">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-4 leading-snug">
              — BEST PLACES TO VISIT IN OCTOBER IN INDIA FOR A RELAXING ESCAPE
            </h3>
            <p className="text-gray-600 mb-3 text-sm sm:text-base">
              Theme: <span className="font-semibold">Travel Inspiration</span>
            </p>
            <p className="text-gray-700 mb-6 text-sm sm:text-base leading-relaxed">
              October is one of the best times to slow down. With pleasant weather
              and fewer crowds, it is perfect for planning a quiet vacation to one
              of the best October travel destinations in India. From the coastlines
              to the mountains, explore hidden gems and enjoy a peaceful getaway.
            </p>

            {/* Button */}
            <Link href="/Contact" className="brown-bg hover:bg-yellow-800 text-white px-6 py-3 rounded-md text-sm sm:text-base font-semibold shadow-md transition" >
              {/* <button className="brown-bg hover:bg-yellow-800 text-white px-6 py-3 rounded-md text-sm sm:text-base font-semibold shadow-md transition"> */}
              Join Us
              {/* </button> */}
            </Link>
          </div>
        </div>
      </section>
      {/* Reels Section */}
      <section className="w-full mb-20 py-12 px-4 sm:px-6 md:px-12 bg-white">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 text-center md:text-left gap-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl cinzel-text brown-text flex items-center gap-3">
            <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
            Our Reels & Stories
          </h1>
        </div>

        <Swiper
          grabCursor
          loop
          slidesPerView="auto"
          spaceBetween={16}
          className="w-full max-w-[1500px] relative pb-10"
        >
          {reels.concat(reels).map((src, index) => (
            <SwiperSlide
              key={index}
              className="!w-[280px] sm:!w-[260px] md:!w-[270px] lg:!w-[250px]"
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg bg-black aspect-[9/16] group">
                <video
                  src={src.video}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                  onMouseEnter={(e) => {
                    e.currentTarget.muted = false;
                    e.currentTarget.play();
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.muted = true;
                    e.currentTarget.currentTime = 0;
                  }}
                />

                {/* Content Bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2">
                  <h4 className="text-lg text-white font-semibold">{src.title}</h4>
                  <p className="text-xs text-gray-200">{src.tagline}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}

          <CustomNav />
        </Swiper>
      </section>

    </>
  );
};

export default BlogPage;
