import { FaChartBar, FaBed, FaUsers, FaCog } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Sidebar() {
  const items = [
    { label: "Dashboard", icon: <FaChartBar /> },
    { label: "Rooms", icon: <FaBed /> },
    { label: "Guests", icon: <FaUsers /> },
    { label: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside className="hidden sm:flex flex-col w-64 bg-white shadow-lg p-5 space-y-4">
      <h1 className="text-2xl font-bold text-[#8B3B0F] mb-4">Ghotul Admin</h1>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <motion.li
            whileHover={{ scale: 1.05 }}
            key={i}
            className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10"
          >
            {item.icon}
            <span>{item.label}</span>
          </motion.li>
        ))}
      </ul>
    </aside>
  );
}
