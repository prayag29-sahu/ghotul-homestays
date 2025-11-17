/* eslint-disable @typescript-eslint/no-explicit-any */

// "use client";

// import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
// import "swiper/css";
// import "swiper/css/pagination";

// import Image from "next/image";
// import rooms from "../../../public/data/Room.json"; // <-- import your JSON file (adjust the path as needed)

// // 🔹 Custom Swiper Navigation
// const CustomNav = () => {
//   const swiper = useSwiper();

//   return (
//     <div className="flex justify-between items-center absolute top-1/2 w-full px-2 sm:px-4 md:px-6 -translate-y-1/2 z-20">
//       {/* Prev */}
//       <button
//         aria-label="Previous slide"
//         onClick={() => swiper.slidePrev()}
//         className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center transition-all duration-300"
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rotate-180" viewBox="0 0 56.898 91">
//           <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
//         </svg>
//       </button>

//       {/* Next */}
//       <button
//         aria-label="Next slide"
//         onClick={() => swiper.slideNext()}
//         className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center transition-all duration-300"
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" viewBox="0 0 56.898 91">
//           <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
//         </svg>
//       </button>
//     </div>
//   );
// };

// // 🔹 Main Component
// const Page3 = () => {
//   return (
//     <section className="w-full pb-0 min-h-screen bg-white px-6 py-20 relative">
//       {/* Heading Section */}
//       <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
//         <h1 className="text-2xl sm:text-3xl md:text-5xl lg:ml-30 cinzel-text brown-text flex items-center gap-3 text-center md:text-left">
//           <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
//           What Ghotul Offers
//         </h1>
//       </div>

//       {/* Swiper Carousel */}
//       <Swiper
//         grabCursor={true}
//         loop={true}
//         centeredSlides={true}
//         slidesPerView={"auto"}
//         spaceBetween={30}
//         pagination={{ clickable: true }}
//         autoHeight={false}
//         className="w-full max-w-[1540px] h-[500px] border-0 !pb-0 relative"
//       >
//         {rooms.map((room, index) => (
//           <SwiperSlide
//             key={index}
//             className="!w-[250px] sm:!w-[400px] md:!w-[450px] lg:!w-[600px] mb-0 pb-0 relative overflow-hidden shadow-lg bg-white"
//           >
//             {/* 🔸 Image */}
//             <div className="w-full h-[280px] sm:h-[350px] md:h-[420px] relative">
//               <Image
//                 src={`/${room.image}`}
//                 alt={room.title}
//                 fill
//                 className="object-cover"
//               />
//             </div>

//             {/* 🔸 Text Section */}
//             <div className="absolute bottom-3 right-0 bg-white/90 backdrop-blur-md px-4 py-2 text-right shadow-lg rounded-l-lg">
//               <h2 className="text-base sm:text-lg font-semibold text-gray-800">
//                 {room.title}
//               </h2>
//               <p className="text-sm text-gray-600 mb-1">{room.description}</p>
//               <div className="text-sm text-gray-700 mb-1">
//                 👥 {room.adults} Guests • 📏 {room.size}   <span className="text-sm font-semibold text-[#A34717]"> ₹{room.price} / night</span> 
//               </div>
//               <a
//                 href={room.href}
//                 className="text-sm brown-text hover:text-black-900 font-medium underline"
//                 aria-label={`See more about ${room.title}`}
//               >
//                 View Details →
//               </a>
//             </div>
//           </SwiperSlide>
//         ))}

//         {/* Custom Navigation */}
//         <CustomNav />
//       </Swiper>

//       {/* Global style fix for pagination spacing */}
//       <style jsx global>{`
//         .swiper {
//           padding-bottom: 0 !important;
//         }
//         .swiper-pagination {
//           bottom: 0 !important;
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Page3;



"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";
// 🔹 Custom Swiper Navigation
const CustomNav = () => {
  const swiper = useSwiper();

  return (
    <div className="flex justify-between items-center absolute top-1/2 w-full px-2 sm:px-4 md:px-6 -translate-y-1/2 z-20">
      {/* Prev */}
      <button
        aria-label="Previous slide"
        onClick={() => swiper.slidePrev()}
        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 rotate-180" viewBox="0 0 56.898 91">
          <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
        </svg>
      </button>

      {/* Next */}
      <button
        aria-label="Next slide"
        onClick={() => swiper.slideNext()}
        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 56.898 91">
          <path d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z" transform="translate(56.898) rotate(90)" fill="#fff" />
        </svg>
      </button>
    </div>
  );
};

// 🔹 Main Component
const Page3 = () => {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch Rooms from Backend
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/rooms`);
        const data = await res.json();

        if (data.success) {
          setRooms(data.data);
        }
      } catch (error) {
        console.error("Error fetching rooms:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  if (loading)
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-12 h-12 border-4 border-[#8B3B0F]/30 border-t-[#8B3B0F] rounded-full animate-spin"></div>
    </div>
  );


  return (
    <section className="w-full pb-0 min-h-screen bg-white px-6 py-20 relative">
      {/* Heading Section */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
        <h1 className="text-2xl sm:text-3xl md:text-5xl cinzel-text brown-text flex items-center gap-3 text-center md:text-left">
          <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
          What Ghotul Offers
        </h1>
      </div>

      {/* Swiper Carousel */}
      <Swiper
        grabCursor={true}
        loop={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        spaceBetween={30}
        pagination={{ clickable: true }}
        className="w-full max-w-[1540px] h-[500px] border-0 !pb-0 relative"
      >
        {rooms.map((room) => (
          <SwiperSlide
            key={room.id}
            className="!w-[250px] sm:!w-[400px] md:!w-[450px] lg:!w-[600px] mb-0 pb-0 relative overflow-hidden shadow-lg bg-white"
          >
            {/* 🔸 Image */}
            <div className="w-full h-[280px] sm:h-[350px] md:h-[420px] relative">
              <Image
                src={room.photos[0]}  // use first image from DB
                alt={room.title}
                fill
                className="object-cover"
              />
            </div>

            {/* 🔸 Text Section */}
            <div className="absolute bottom-3 right-0 bg-white/90 backdrop-blur-md px-4 py-2 text-right shadow-lg rounded-l-lg">
              <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                {room.title}
              </h2>

              <p className="text-sm text-gray-600 mb-1">{room.description}</p>

              <div className="text-sm text-gray-700 mb-1">
                👥 {room.adults} Guests • 📏 {room.size}
                <span className="text-sm font-semibold text-[#A34717]"> ₹{room.price} / night</span>
              </div>

              <a
                href={`/rooms/${room.id}`}
                className="text-sm brown-text hover:text-black font-medium underline"
              >
                View Details →
              </a>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Navigation */}
        <CustomNav />
      </Swiper>

      {/* Pagination Style Fix */}
      <style jsx global>{`
        .swiper {
          padding-bottom: 0 !important;
        }
        .swiper-pagination {
          bottom: 0 !important;
        }
      `}</style>
    </section>
  );
};

export default Page3;
