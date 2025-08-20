import React from 'react'

export default function Navbar() {
  return (
    <nav className="bg-gray-900 p-4 flex justify-between items-center">
      <div className="text-xl font-bold">H&L Signs</div>
      <ul className="flex gap-4">
        <li><a href="#" className="hover:text-gray-400">Home</a></li>
        <li><a href="#" className="hover:text-gray-400">Services</a></li>
        <li><a href="#" className="hover:text-gray-400">Contact</a></li>
      </ul>
    </nav>
  )
}
