// import { FaChartBar, FaBed, FaUsers, FaCog } from "react-icons/fa";
// import { motion } from "framer-motion";

// export default function Sidebar() {
//   const items = [
//     { label: "Dashboard", icon: <FaChartBar /> },
//     { label: "Rooms", icon: <FaBed /> },
//     { label: "Guests", icon: <FaUsers /> },
//     { label: "Settings", icon: <FaCog /> },
//   ];

//   return (
//     <aside className="hidden sm:flex flex-col w-64 bg-white shadow-lg p-5 space-y-4">
//       <h1 className="text-2xl font-bold text-[#8B3B0F] mb-4">Ghotul Admin</h1>
//       <ul className="space-y-2">
//         {items.map((item, i) => (
//           <motion.li
//             whileHover={{ scale: 1.05 }}
//             key={i}
//             className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
//           >
//             {item.icon}
//             <span>{item.label}</span>
//           </motion.li>
//         ))}
//       </ul>
//     </aside>
//   );
// }


import { FaChartBar, FaBed, FaUsers, FaCog } from "react-icons/fa";

export default function Sidebar() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const yOffset = -80; // header height compensation
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };


  return (
    <aside className="hidden sm:flex flex-col w-64 bg-white shadow-lg p-5 space-y-4">
      <h1 className="text-2xl font-bold text-[#8B3B0F] mb-4">Ghotul Admin</h1>

      <ul className="space-y-2">

        {/* Dashboard */}
        <li
          onClick={() => scrollToSection("dashboard")}
          className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
        >
          <FaChartBar />
          <span>Dashboard</span>
        </li>

        {/* Rooms */}
        <li
          onClick={() => scrollToSection("logins")}
          className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
        >
          <FaBed />
          <span>Login Data</span>
        </li>
        <li
          onClick={() => scrollToSection("inquiry")}
          className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
        >
          <FaBed />
          <span>Makrketing Enquiry</span>
        </li>
        <li
          onClick={() => scrollToSection("rooms")}
          className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
        >
          <FaBed />
          <span>Rooms</span>
        </li>
        <li
          onClick={() => scrollToSection("bookings")}
          className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
        >
          <FaBed />
          <span>Booking Details</span>
        </li>

        {/* Guests */}
        <li
          onClick={() => scrollToSection("guests")}
          className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
        >
          <FaUsers />
          <span>Guests</span>
        </li>

        {/* Settings */}
        <li
          onClick={() => scrollToSection("settings")}
          className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
        >
          <FaCog />
          <span>Settings</span>
        </li>

      </ul>
    </aside>
  );
}
