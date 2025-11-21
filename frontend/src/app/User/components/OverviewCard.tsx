/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { motion } from "framer-motion";
// import { LucideIcon } from "lucide-react";

// interface OverviewCardProps {
//     title: string;
//     value: string | number;
//     icon: LucideIcon;
//     color?: string; // Tailwind color name
// }

// export default function OverviewCard({ title, value, icon: Icon, color = "blue" }: OverviewCardProps) {
//     return (
//         <motion.div
//             whileHover={{ scale: 1.03 }}
//             transition={{ type: "spring", stiffness: 200 }}
//             className="bg-white dark:bg-gray-900 shadow-sm border rounded-xl p-5 flex items-center gap-5 cursor-pointer hover:shadow-md transition"
//         >
//             {/* ICON BOX */}
//             <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white bg-${color}-500`}>
//                 <Icon size={24} />
//             </div>

//             {/* TEXT */}
//             <div>
//                 <p className="text-gray-500 dark:text-gray-300 text-sm">{title}</p>
//                 <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-1">{value}</h2>
//             </div>
//         </motion.div>
//     );
// }








"use client";

import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
    title: string;
    value: string | number;
    icon: React.ComponentType<any>;
    color?: "blue" | "green" | "purple" | "yellow" | "red";
}


const colorMap: Record<string, string> = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    purple: "bg-purple-500",
    yellow: "bg-yellow-400",
    red: "bg-red-500",
};

export default function OverviewCard({ title, value, icon: Icon, color = "blue" }: Props) {
    return (
        <motion.div whileHover={{ scale: 1.02 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 flex gap-4 items-center">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white ${colorMap[color]}`}>
                <Icon />
            </div>
            <div>
                <div className="text-sm text-gray-500 dark:text-gray-300">{title}</div>
                <div className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{value}</div>
            </div>
        </motion.div>
    );
}
