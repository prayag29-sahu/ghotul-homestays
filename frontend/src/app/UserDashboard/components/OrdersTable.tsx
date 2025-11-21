// File: frontend/src/components/OrdersTable.tsx
import React from 'react'

const data = [
    { id: '#00745', date: 'Fri, 04-30-21', type: 'ABA', employee: 'David Wise', method: 'Bank Transfer', amount: '$120.00', status: 'Delivered' },
    { id: '#00343', date: 'Fri, 04-30-21', type: 'ABA', employee: 'Wade Warren', method: 'Ewallets', amount: '$90.00', status: 'On way' },
    { id: '#00865', date: 'May 13, 2022', type: 'ABA', employee: 'Leslie Alexander', method: 'Cash', amount: '$240.00', status: 'Delivered' },
    { id: '#00864', date: 'Mar 13, 2022', type: 'ABA', employee: 'Jacob Jones', method: 'Direct Deposit', amount: '$50.43', status: 'Canceled' },
]

const OrdersTable: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">All Orders</h3>
                <div className="text-sm text-gray-500">Filter</div>
            </div>

            <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="text-gray-500 text-xs uppercase">
                        <tr>
                            <th className="py-3 px-3">Order ID</th>
                            <th className="py-3 px-3">Date & Time</th>
                            <th className="py-3 px-3">Type</th>
                            <th className="py-3 px-3">Employee</th>
                            <th className="py-3 px-3">Payment Method</th>
                            <th className="py-3 px-3">Amount</th>
                            <th className="py-3 px-3">Status</th>
                        </tr>
                    </thead>

                    <tbody className="text-gray-700">
                        {data.map((row) => (
                            <tr key={row.id} className="border-t">
                                <td className="py-3 px-3 font-medium">{row.id}</td>
                                <td className="py-3 px-3 text-sm text-gray-500">{row.date}</td>
                                <td className="py-3 px-3">{row.type}</td>
                                <td className="py-3 px-3">{row.employee}</td>
                                <td className="py-3 px-3">{row.method}</td>
                                <td className="py-3 px-3">{row.amount}</td>
                                <td className="py-3 px-3">
                                    <span className={`px-3 py-1 rounded-full text-xs ${row.status === 'Delivered' ? 'bg-green-100 text-green-800' : row.status === 'Canceled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {row.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default OrdersTable