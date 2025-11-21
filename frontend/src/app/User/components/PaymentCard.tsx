// "use client";

// import { CheckCircle, XCircle, Wallet, Calendar } from "lucide-react";

// interface PaymentCardProps {
//     orderId: string;
//     paymentId?: string;
//     amount: number;
//     status: "paid" | "failed" | "pending";
//     date: string;
//     method?: string; // UPI / Card / Wallet / Netbanking
// }

// export default function PaymentCard({
//     orderId,
//     paymentId,
//     amount,
//     status,
//     date,
//     method = "Online",
// }: PaymentCardProps) {
//     return (
//         <div className="bg-white dark:bg-gray-900 shadow-sm border rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 hover:shadow-md transition">

//             {/* LEFT SIDE */}
//             <div className="flex items-start gap-4">

//                 {/* Status Icon */}
//                 <div>
//                     {status === "paid" && <CheckCircle className="text-green-600" size={28} />}
//                     {status === "failed" && <XCircle className="text-red-600" size={28} />}
//                     {status === "pending" && <Wallet className="text-yellow-600" size={28} />}
//                 </div>

//                 {/* Details */}
//                 <div>
//                     <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
//                         ₹ {amount}
//                     </h3>

//                     <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
//                         Order ID: <span className="font-medium">{orderId}</span>
//                     </p>

//                     {paymentId && (
//                         <p className="text-sm text-gray-600 dark:text-gray-300">
//                             Payment ID: <span className="font-medium">{paymentId}</span>
//                         </p>
//                     )}

//                     <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
//                         <Calendar size={15} /> {date}
//                     </p>

//                     <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
//                         Method: <span className="font-medium">{method}</span>
//                     </p>
//                 </div>
//             </div>

//             {/* RIGHT SIDE STATUS BADGE */}
//             <div>
//                 {status === "paid" && (
//                     <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
//                         Completed
//                     </span>
//                 )}

//                 {status === "failed" && (
//                     <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-700 font-medium">
//                         Failed
//                     </span>
//                 )}

//                 {status === "pending" && (
//                     <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 font-medium">
//                         Pending
//                     </span>
//                 )}
//             </div>
//         </div>
//     );
// }









"use client";

import { CheckCircle, XCircle, Wallet, Calendar } from "lucide-react";

interface Props {
    orderId: string;
    paymentId?: string;
    amount: number;
    status: "paid" | "failed" | "pending";
    date: string;
    method?: string;
}

export default function PaymentCard({ orderId, paymentId, amount, status, date, method = "Online" }: Props) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                {status === "paid" ? <CheckCircle className="text-green-600" /> : status === "failed" ? <XCircle className="text-red-600" /> : <Wallet className="text-yellow-600" />}
                <div>
                    <div className="font-semibold text-gray-800 dark:text-gray-100">₹ {amount}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-300">Order: {orderId} {paymentId && ` · ${paymentId}`}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-300"><Calendar className="inline mr-1" /> {date} · {method}</div>
                </div>
            </div>

            <div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${status === "paid" ? "bg-green-100 text-green-700" : status === "failed" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {status === "paid" ? "Completed" : status === "failed" ? "Failed" : "Pending"}
                </span>
            </div>
        </div>
    );
}
