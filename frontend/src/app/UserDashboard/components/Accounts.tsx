// File: frontend/src/components/Accounts.tsx
import React from 'react'

const Accounts: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex gap-4">
                <img src="/avatar.jpg" alt="user" className="w-24 h-24 rounded-lg object-cover" />
                <div className="flex-1">
                    <h3 className="font-semibold">Cameron Green</h3>
                    <p className="text-sm text-gray-500">userid1001@gmail.com</p>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-600">
                        <div>
                            <div className="text-xs text-gray-400">Number</div>
                            <div className="font-medium">+880 123456789</div>
                        </div>
                        <div>
                            <div className="text-xs text-gray-400">Gender</div>
                            <div className="font-medium">Male</div>
                        </div>

                        <div>
                            <div className="text-xs text-gray-400">Birthday</div>
                            <div className="font-medium">06 Jun 1996</div>
                        </div>
                        <div>
                            <div className="text-xs text-gray-400">Registered Since</div>
                            <div className="font-medium">20 Aug 2021</div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-green-400 to-emerald-500 text-white">
                <div className="text-sm">Favourite Item</div>
                <div className="font-semibold">Pizza</div>
            </div>
        </div>
    )
}

export default Accounts