// // "use client";

// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { FaSearch, FaHome, FaBed } from "react-icons/fa";

// // export default function BottomNav() {
// //     const pathname = usePathname();

// //     return (
// //         <div className="md:hidden fixed h-[70px] bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
// //             <div className="grid grid-cols-3 divide-x divide-gray-200">
// //                 {/* Search */}
// //                 <button
// //                     aria-label="Search"
// //                     className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
// //                     onClick={() => alert("Search feature coming soon!")}
// //                 >
// //                     <FaSearch className="h-6 w-6 mb-1 text-[#8B3B0F]" />
// //                     <span className="text-xs font-medium">Search</span>
// //                 </button>

// //                 {/* Book Now */}
// //                 <button
// //                     aria-label="Book a stay"
// //                     className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
// //                     onClick={() => alert("Booking feature coming soon!")}
// //                 >
// //                     <FaBed className="h-6 w-6 mb-1 text-[#8B3B0F]" />
// //                     <span className="text-xs font-medium">Book Now</span>
// //                 </button>

// //                 {/* Home */}
// //                 <Link
// //                     href="/"
// //                     aria-label="Home"
// //                     className={`flex flex-col items-center justify-center py-3 transition ${pathname === "/"
// //                         ? "text-[#8B3B0F] font-semibold"
// //                         : "text-gray-600 hover:text-[#8B3B0F]"
// //                         }`}
// //                 >
// //                     <FaHome className="h-6 w-6 mb-1" />
// //                     <span className="text-xs font-medium">Home</span>
// //                 </Link>
// //             </div>
// //         </div>
// //     );
// // }



// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { FaSearch, FaHome, FaBed } from "react-icons/fa";
// import { XMarkIcon } from "@heroicons/react/24/solid";

// export default function BottomNav() {
//   const pathname = usePathname();
//   const router = useRouter();

//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const suggestions = [
//     { name: "Rooms", path: "/Rooms" },
//     { name: "Events", path: "/Eventss" },
//     { name: "Traditions", path: "/Traditions" },
//     { name: "Destinations", path: "/Blogs" },
//     { name: "Blogs", path: "/Blogs" },
//     { name: "Contact", path: "/Contact" },
//   ];

//   const handleSearch = () => {
//     const match = suggestions.find((item) =>
//       item.name.toLowerCase().includes(query.toLowerCase())
//     );
//     if (match) {
//       router.push(match.path);
//       setQuery("");
//       setSearchOpen(false);
//     }
//   };

//   return (
//     <>
//       {/* 🌐 Bottom Navigation Bar */}
//       <div className="md:hidden fixed h-[70px] bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
//         <div className="grid grid-cols-3 divide-x divide-gray-200">
//           {/* 🔍 Search Button */}
//           <button
//             aria-label="Search"
//             className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
//             onClick={() => setSearchOpen(true)}
//           >
//             <FaSearch className="h-6 w-6 mb-1 text-[#8B3B0F]" />
//             <span className="text-xs font-medium">Search</span>
//           </button>

//           {/* 🏨 Book Now */}
//           <button
//             aria-label="Book a stay"
//             className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
//             onClick={() => alert("Booking feature coming soon!")}
//           >
//             <FaBed className="h-6 w-6 mb-1 text-[#8B3B0F]" />
//             <span className="text-xs font-medium">Book Now</span>
//           </button>

//           {/* 🏠 Home */}
//           <Link
//             href="/"
//             aria-label="Home"
//             className={`flex flex-col items-center justify-center py-3 transition ${
//               pathname === "/"
//                 ? "text-[#8B3B0F] font-semibold"
//                 : "text-gray-600 hover:text-[#8B3B0F]"
//             }`}
//           >
//             <FaHome className="h-6 w-6 mb-1" />
//             <span className="text-xs font-medium">Home</span>
//           </Link>
//         </div>
//       </div>

//       {/* 🔎 Floating Search Bar (opens on click) */}
//       {searchOpen && (
//         <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-xl shadow-lg p-4 z-[60] transition-all duration-300">
//           {/* ❌ Close button */}
//           <button
//             onClick={() => {
//               setSearchOpen(false);
//               setQuery("");
//             }}
//             className="absolute -top-3 -right-3 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700"
//           >
//             <XMarkIcon className="h-4 w-4" />
//           </button>

//           {/* ✏️ Input Field */}
//           <div className="relative w-full">
//             <input
//               type="text"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Search here..."
//               className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#8B3B0F]"
//               onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//             />
//             <button
//               onClick={handleSearch}
//               className="absolute right-2 top-1/2 transform -translate-y-1/2 brown-bg text-white hover:bg-[#8B3B0F]/90 p-2 rounded-full shadow-md transition hover:scale-110"
//               aria-label="Search"
//             >
//               <FaSearch className="h-4 w-4" />
//             </button>
//           </div>

//           {/* 💡 Suggestions */}
//           <ul className="mt-3 space-y-2">
//             {suggestions
//               .filter((item) =>
//                 item.name.toLowerCase().includes(query.toLowerCase())
//               )
//               .map((item, index) => (
//                 <li
//                   key={index}
//                   onClick={() => {
//                     router.push(item.path);
//                     setSearchOpen(false);
//                     setQuery("");
//                   }}
//                   className="px-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
//                 >
//                   {item.name}
//                 </li>
//               ))}
//           </ul>
//         </div>
//       )}
//     </>
//   );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaSearch, FaHome, FaBed } from "react-icons/fa";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { IoMdClose } from "react-icons/io";
import AvailabilityCalendar from "../Pages/AvailabilityCalander"; // ✅ Make sure this path is correct

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showDatepicker, setShowDatepicker] = useState(false); // ✅ for modal

  const suggestions = [
    { name: "Rooms", path: "/Rooms" },
    { name: "Events", path: "/Eventss" },
    { name: "Traditions", path: "/Traditions" },
    { name: "Destinations", path: "/Blogs" },
    { name: "Blogs", path: "/Blogs" },
    { name: "Contact", path: "/Contact" },
  ];

  const handleSearch = () => {
    const match = suggestions.find((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
    if (match) {
      router.push(match.path);
      setQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* 🌐 Bottom Navigation Bar */}
      <div className="md:hidden fixed h-[70px] bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
        <div className="grid grid-cols-3 divide-x divide-gray-200">
          {/* 🔍 Search */}
          <button
            aria-label="Search"
            className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
            onClick={() => setSearchOpen(true)}
          >
            <FaSearch className="h-6 w-6 mb-1 text-[#8B3B0F]" />
            <span className="text-xs font-medium">Search</span>
          </button>

          {/* 🏨 Book Now */}
          <button
            aria-label="Book a stay"
            onClick={() => setShowDatepicker(true)} // ✅ Opens datepicker modal
            className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
          >
            <FaBed className="h-6 w-6 mb-1 text-[#8B3B0F]" />
            <span className="text-xs font-medium">Book Now</span>
          </button>

          {/* 🏠 Home */}
          <Link
            href="/"
            aria-label="Home"
            className={`flex flex-col items-center justify-center py-3 transition ${
              pathname === "/"
                ? "text-[#8B3B0F] font-semibold"
                : "text-gray-600 hover:text-[#8B3B0F]"
            }`}
          >
            <FaHome className="h-6 w-6 mb-1" />
            <span className="text-xs font-medium">Home</span>
          </Link>
        </div>
      </div>

      {/* 🔎 Floating Search Bar */}
      {searchOpen && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-xl shadow-lg p-4 z-[60] transition-all duration-300">
          <button
            onClick={() => {
              setSearchOpen(false);
              setQuery("");
            }}
            className="absolute -top-3 -right-3 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>

          <div className="relative w-full">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search here..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#8B3B0F]"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 brown-bg text-white hover:bg-[#8B3B0F]/90 p-2 rounded-full shadow-md transition hover:scale-110"
              aria-label="Search"
            >
              <FaSearch className="h-4 w-4" />
            </button>
          </div>

          <ul className="mt-3 space-y-2">
            {suggestions
              .filter((item) =>
                item.name.toLowerCase().includes(query.toLowerCase())
              )
              .map((item, index) => (
                <li
                  key={index}
                  onClick={() => {
                    router.push(item.path);
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="px-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
                >
                  {item.name}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* 🗓️ Date Picker / Room Availability Calendar Modal */}
      {showDatepicker && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[70] p-4">
          <div className="bg-[#F4E9D9] rounded-2xl p-6 w-full max-w-6xl relative shadow-xl">
            <button
              aria-label="close availability calendar"
              onClick={() => setShowDatepicker(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
            >
              <IoMdClose />
            </button>

            <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6 text-center">
              Room Availability Calendar
            </h2>

            <div className="max-h-[70vh] overflow-y-auto">
              <AvailabilityCalendar
                onBookingComplete={() => setShowDatepicker(false)} user={null}              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
