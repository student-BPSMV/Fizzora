
import React from 'react'

const Navbar = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="relative z-20 flex flex-wrap items-center justify-between px-6 md:px-16 py-6 border-b border-gray-800 bg-black backdrop-blur-md">

        {/* Logo */}
        <a
          href="/"
          className="text-3xl font-black italic text-red-600 tracking-tight"
        >
          FIZZORA.
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10 text-gray-300 font-semibold text-md">
          <a href="/" className="text-red-500 hover:text-red-400">
            Home
          </a>

          <a href="#story" className="hover:text-red-500 transition">
            About
          </a>

          <a href="#categories" className="hover:text-red-500 transition">
            Categories
          </a>

          <a href="#moments" className="hover:text-red-500 transition">
            Moments
          </a>

          <a href="#testimonials" className="hover:text-red-500 transition">
            Testimonials
          </a>
        </div>

        {/* Shop Button */}
        <a
          href="#categories"
          className="bg-red-600 text-white hover:bg-red-700 px-6 py-3 rounded-full font-semibold transition duration-300"
        >
          Shop Now →
        </a>

      </nav>
    </>
  )
}

export default Navbar
