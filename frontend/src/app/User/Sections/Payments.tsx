/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/Sections/Payments.tsx
"use client";
import React, { useEffect, useState } from "react";

export default function PaymentsSection({ user }: { user: any }) {
    const [payments, setPayments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;
        setLoading(true);
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/payments?email=${encodeURIComponent(user.email)}`)
            .then((r) => r.json())
            .then((j) => setPayments(j.data || []))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user?.email]);

    if (loading) return <div>Loading payments...</div>;

    return (
        <div className="space-y-3">
            {payments.length === 0 && <div className="text-gray-500">No payments found</div>}
            {payments.map((p) => (
                <div key={p.orderId} className="p-3 bg-white dark:bg-gray-800 rounded shadow flex justify-between">
                    <div>
                        <div className="font-medium">Order: {p.orderId}</div>
                        <div className="text-sm text-gray-500">{p.method} • {p.paymentId}</div>
                    </div>
                    <div className="text-right">
                        <div className="font-semibold">₹ {p.amount}</div>
                        <div className="text-xs text-gray-500">{new Date(p.date).toLocaleString()}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}
