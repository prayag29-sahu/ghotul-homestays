/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useEffect, useState } from "react";
// import PaymentCard from "../components/PaymentCard";

// interface PaymentData {
//     orderId: string;
//     paymentId?: string;
//     amount: number;
//     status: "paid" | "failed" | "pending";
//     date: string;
//     method: string;
// }

// export default function PaymentsPage() {
//     const [payments, setPayments] = useState<PaymentData[]>([]);
//     const [loading, setLoading] = useState(true);

//     const userId = "123"; // replace with real user id later

//     useEffect(() => {
//         async function fetchPayments() {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/user/payments?userId=${userId}`
//             );
//             const json = await res.json();
//             setPayments(json.data);
//             setLoading(false);
//         }

//         fetchPayments();
//     }, []);

//     if (loading) return <p className="text-center">Loading...</p>;

//     return (
//         <div className="grid gap-5">
//             {payments.length === 0 && (
//                 <p className="text-center text-gray-500">No payment history found</p>
//             )}

//             {payments.map((p, i) => (
//                 <PaymentCard
//                     key={i}
//                     orderId={p.orderId}
//                     paymentId={p.paymentId}
//                     amount={p.amount}
//                     status={p.status}
//                     date={p.date}
//                     method={p.method}
//                 />
//             ))}
//         </div>
//     );
// }










"use client";

import { useEffect, useState } from "react";
import PaymentCard from "../components/PaymentCard";

export default function PaymentsPage() {
    const [payments, setPayments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const userId = "123";

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/payments?userId=${userId}`);
                const json = await res.json();
                setPayments(json.data || []);
            } catch (e) { console.error(e); }
            setLoading(false);
        })();
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <div className="space-y-4">
            {payments.length === 0 && <p className="text-center text-gray-500">No payments yet</p>}
            {payments.map((p, i) => <PaymentCard key={i} orderId={p.orderId} paymentId={p.paymentId} amount={p.amount} status={p.status} date={p.date} method={p.method} />)}
        </div>
    );
}
