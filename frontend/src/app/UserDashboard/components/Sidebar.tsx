import React from 'react'

const Sidebar: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl shadow-sm p-4 h-full sticky top-6">
            <div className="flex items-center gap-3 px-2 py-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white font-semibold">N</div>
                <div>
                    <div className="text-sm font-semibold">ARK Studio</div>
                </div>
            </div>

            <nav className="mt-6 space-y-2">
                <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#f0f9f6] text-[#0f5132] font-medium" href="#">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M3 12h18M3 17h18" /></svg>
                    Dashboard
                </a>

                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50" href="#">
                    <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    Customers
                </a>

                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50" href="#">Settings</a>
                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50" href="#">Help</a>
            </nav>

            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 text-white">
                <div className="text-sm">You do not have a valid subscription.</div>
                <button className="mt-3 w-full py-2 bg-white/30 rounded-lg text-sm font-semibold">Get Pro Now!</button>
            </div>

            <div className="mt-6 text-sm text-gray-500 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7" /></svg>
                Logout
            </div>
        </div>
    )
}

export default Sidebar
