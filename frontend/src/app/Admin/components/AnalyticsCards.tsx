import { FaBed, FaUserCheck, FaTimesCircle } from "react-icons/fa";

export default function AnalyticsCards() {
  const cards = [
    { label: "Check-ins", value: 42, icon: <FaBed />, color: "bg-green-100" },
    { label: "Extended", value: 8, icon: <FaUserCheck />, color: "bg-pink-100" },
    { label: "Cancelled", value: 3, icon: <FaTimesCircle />, color: "bg-yellow-100" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className={`flex items-center justify-between ${c.color} rounded-xl p-5 shadow-md`}
        >
          <div>
            <h3 className="text-2xl font-bold text-[#8B3B0F]">{c.value}</h3>
            <p className="text-gray-600 text-sm">{c.label}</p>
          </div>
          <div className="text-3xl text-[#8B3B0F]">{c.icon}</div>
        </div>
      ))}
    </div>
  );
}
