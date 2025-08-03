import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-100 h-full p-4 border-r overflow-y-auto">
      <ul className="space-y-4">
        <li className="font-bold text-gray-700 uppercase tracking-wide">Navigation</li>
        <li>
          <Link to="/" className="block px-2 py-1 rounded hover:bg-gray-200">
            Home
          </Link>
        </li>
        <li>
          <Link to="/problems" className="block px-2 py-1 rounded hover:bg-gray-200">
            Problems
          </Link>
        </li>
        <li>
          <Link to="/categories" className="block px-2 py-1 rounded hover:bg-gray-200">
            Categories
          </Link>
        </li>
        <li>
          <Link to="/profile" className="block px-2 py-1 rounded hover:bg-gray-200">
            Profile
          </Link>
        </li>
      </ul>
    </aside>
  )
}
