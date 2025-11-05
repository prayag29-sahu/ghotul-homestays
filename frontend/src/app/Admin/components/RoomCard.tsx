/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import { JSX } from "react";
import { FaWifi, FaTv, FaUtensils, FaSnowflake } from "react-icons/fa";

export default function RoomCard({ room }: any) {
  const icons: Record<string, JSX.Element> = {
    WiFi: <FaWifi />,
    TV: <FaTv />,
    Breakfast: <FaUtensils />,
    AC: <FaSnowflake />,
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden"
    >
      <img
        src={room.image}
        alt={room.name}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#8B3B0F]">{room.name}</h3>
        <p className="text-gray-600 text-sm">{room.type}</p>
        <p className="text-gray-500 text-sm mt-1">{room.capacity}</p>
        <p className="text-[#8B3B0F] font-bold mt-2">₹{room.price}/night</p>

        <div className="flex gap-3 mt-2 text-[#8B3B0F] text-lg">
          {room.facilities.map((f: string, i: number) => (
            <span key={i}>{icons[f]}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
