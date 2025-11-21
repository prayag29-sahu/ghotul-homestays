// File: frontend/src/components/Bookings.tsx
import React from 'react'

const Bookings: React.FC = () => {
    // sample numbers; in real app fetch from API
    const totalBookings = 290
    const totalPoints = 300

    return (
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">Summary</h3>
                <div className="text-sm text-gray-500">All Orders</div>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-[#f8faf8] rounded-lg text-center">
                    <div className="text-xs text-gray-400">Total Bookings</div>
                    <div className="text-lg font-bold">{totalBookings}</div>
                </div>

                <div className="p-3 bg-[#f8faf8] rounded-lg text-center">
                    <div className="text-xs text-gray-400">Points</div>
                    <div className="text-lg font-bold">{totalPoints}</div>
                </div>

                <div className="p-3 bg-[#f8faf8] rounded-lg text-center">
                    <div className="text-xs text-gray-400">Avg Order</div>
                    <div className="text-lg font-bold">$200</div>
                </div>

                <div className="p-3 bg-[#f8faf8] rounded-lg text-center">
                    <div className="text-xs text-gray-400">Last Visit</div>
                    <div className="text-lg font-bold">24 Aug 2022</div>
                </div>
            </div>
        </div>
    )
}

export default Bookings
