// File: frontend/src/components/Header.tsx
import React from 'react'

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between bg-transparent">
      <h2 className="text-xl font-semibold">Customer Profile</h2>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex sm:items-center sm:gap-3 bg-white p-2 rounded-lg shadow-sm">
          <img src="/avatar.jpg" alt="avatar" className="w-10 h-10 rounded-full object-cover" />
          <div className="text-sm">
            <div className="font-medium">Cameron Green</div>
            <div className="text-xs text-gray-500">Member since Aug 2021</div>
          </div>
        </div>

        <button className="sm:hidden p-2 rounded-md bg-white shadow">Menu</button>
      </div>
    </header>
  )
}

export default Header