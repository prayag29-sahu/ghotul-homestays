
// "use client";

// import React from "react";
// import Link from "next/link";
// import Taj from "../../../public/Images/Events/d.jpg";

// import "swiper/css";
// import "swiper/css/pagination";
// import { Swiper, SwiperSlide, useSwiper } from "swiper/react";


// // import { Swiper, SwiperSlide, useSwiper } from "swiper/react";

// import Image from "next/image";

// import Img2 from "../../../public/Images/Blog/Section1/2.jpg";
// import Img3 from "../../../public/Images/Blog/Section1/3.jpg";
// import Img4 from "../../../public/Images/Blog/Section1/4.jpg";
// import Img5 from "../../../public/Images/Blog/Section1/5.jpg";
// import Img6 from "../../../public/Images/Blog/Section1/6.jpg";
// import Img7 from "../../../public/Images/Blog/Section1/7.jpg";
// import Img8 from "../../../public/Images/Blog/Section1/8.jpg";

// // Dummy data
// const images = [

//   { src: Img2, title: "Tropical Retreat Rooms & Services", link: "See More" },
//   { src: Img3, title: "Exciting Indoor Games", link: "See More" },
//   { src: Img4, title: "Stay Experience", link: "See More" },
//   { src: Img5, title: "Premium Luxury Rooms", link: "See More" },
//   { src: Img6, title: "Rakhi Festival Celebration", link: "See More" },
//   { src: Img7, title: "Independence Day Events", link: "See More" },
//   { src: Img8, title: "Guest With Us", link: "See More" },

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
//   const swiper = useSwiper();
//   return (
//     <div className="flex justify-between items-center absolute top-1/3 w-full px-2 sm:px-4 md:px-6 -translate-y-1/2 z-20">
//       {/* Prev */}
//       <button
//         aria-label="Previous slide"
//         onClick={() => swiper.slidePrev()}
//         className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-md flex items-center justify-center transition"
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rotate-180" viewBox="0 0 56.898 91">
//           <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
//         </svg>
//       </button>

//       {/* Next */}
//       <button
//         aria-label="Next slide"
//         onClick={() => swiper.slideNext()}
//         className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-md flex items-center justify-center transition"
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" viewBox="0 0 56.898 91">
//           <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
//         </svg>
//       </button>
//     </div>
//   );
// };

//   return (
//     <>
//       {/*  Banner Section */}
//       <div
//         className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] bg-cover bg-center"
//         style={{
//           backgroundImage: `url(${Taj.src})`,
//         }}
//       >
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/25"></div>

//         {/* Content */}
//         <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-8 md:px-10 pb-3 sm:pb-4 md:pb-5">
//           {/* Heading with line on left */}
//           <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
//             {/* Line */}
//             <span className="hidden sm:block w-10 sm:w-16 md:w-20 h-[2px] bg-white"></span>

//             {/* Heading */}
//             <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-white leading-snug font-semibold cinzel-text">
//               🗓️ Events & Festivals <br className="hidden sm:block" />
//               <span className="text-gray-200">
//                 “Seasonal events, tribal festivals, and cultural programs.”
//               </span>
//             </h1>

//             {/* Navigation Link */}
//             <div className="sm:mt-0 sm:ml-auto w-fit px-3 sm:px-4 py-2 rounded shadow text-sm sm:text-base md:text-lg light-brown-bg text-gray-800">
//               <Link href="/" className="text-gray-700 hover:text-white">
//                 Home
//               </Link>{" "}
//               &nbsp;/&nbsp;
//               <span className="brown-text">Events</span>
//             </div>
//           </div>
//         </div>
//       </div>



//       {/* blog-Page1 */}
//       {/* <section className="bg-white py-16 px-[5%]">
      
//         <div className="text-center mb-12">
//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-gray-800 relative inline-block">
//             <span className="relative z-10">LATEST STORY</span>
//             <span className="absolute left-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
//             <span className="absolute right-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
//           </h2>
//         </div>


//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
        
//           <div className="w-full">
//             <img
//               src="/Images/Blog/C.jpg"
//               alt="Travel Inspiration"
//               className="w-full h-[300px] sm:h-[400px] object-cover rounded-lg shadow-lg"
//             />
//           </div>

     
//           <div className="text-left">
//             <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-4 leading-snug">
//               — BEST PLACES TO VISIT IN OCTOBER IN INDIA FOR A RELAXING ESCAPE
//             </h3>
//             <p className="text-gray-600 mb-3 text-sm sm:text-base">
//               Theme: <span className="font-semibold">Travel Inspiration</span>
//             </p>
//             <p className="text-gray-700 mb-6 text-sm sm:text-base leading-relaxed">
//               October is one of the best times to slow down. With pleasant weather
//               and fewer crowds, it is perfect for planning a quiet vacation to one
//               of the best October travel destinations in India. From the coastlines
//               to the mountains, explore hidden gems and enjoy a peaceful getaway.
//             </p>

          
//             <button className="bg-yellow-700 hover:bg-yellow-800 text-white px-6 py-3 rounded-md text-sm sm:text-base font-semibold shadow-md transition">
//               Explore more
//             </button>
//           </div>
//         </div>
//       </section> */}

//       {/* Blog Page2 */}
//       {/* <section className="w-full min-h-screen bg-white px-6 py-12 relative">
        
//         <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
//           <h1 className="text-2xl sm:text-3xl md:text-5xl lg:ml-30 cinzel-text flex items-center gap-3 text-center md:text-left">
//             <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
//             Our Blogs
//           </h1>
//           <h3 className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl sm:max-w-2xl text-center md:text-left">
//             In just 3 months, travellers have rated us <span className="font-semibold">4.9★</span> and{" "}
//             <span className="font-semibold">71%</span> of guests are repeat customers.
//           </h3>
//         </div>

     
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
//       <section className="w-full mb-20 bg-white px-6 py-12">
//         {/* Top Heading Section */}
//         <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
//           <h1 className="text-2xl uppercase lg:ml-40 sm:text-3xl md:text-5xl cinzel-text brown-text flex items-center gap-3 text-center md:text-left">
//             <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
//             Events and Enjoyment
//           </h1>
//           <h3 className="text-sm mr-10 sm:text-base md:text-lg text-gray-600 max-w-xl sm:max-w-2xl text-center md:text-left">
//             Activities, workshops, and cultural immersion you can enjoy during your stays. Dive into scenic visuals of the place, people, and homestays. Explore seasonal events, tribal festivals, and unique cultural programs.
//           </h3>
//         </div>


//         {/* Flex Slider */}
//         <div className="flex flex-col md:flex-row justify-center items-center gap-6">
//           {images.map((item, index) => (
//             <div
//               key={index}
//               className="w-full md:w-1/3 relative rounded-lg shadow-lg overflow-hidden"
//             >
//               {/* Image */}
//               <div className="w-full h-64 md:h-80 relative">
//                 <Image
//                   src={item.src}
//                   alt={item.title}
//                   fill
//                   className="object-cover"
//                 />
//               </div>

//               {/* Text Overlay */}
//               <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-2 rounded shadow">
//                 <h2 className="text-sm md:text-base font-semibold text-gray-800">{item.title}</h2>
//                 {/* <p className="text-xs text-yellow-700 cursor-pointer">{item.link}</p> */}
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>


//     </>
//   );
// };

// export default Page;

export default function EventsPage() {
  return (
    <div>
      <h1>Welcome to Events Page</h1>
    </div>
  );
}
