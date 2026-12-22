"use client";
import React from 'react'

const Footer = () => {
  return (
    <footer className="text-gray-400 bg-black body-font border-t border-gray-800">

      <div className="container px-5 py-20 mx-auto">

        <div className="flex flex-wrap md:text-left text-center order-first">

          {/* Brand Information */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">

            <h2 className="text-4xl font-extrabold text-red-600 tracking-wider mb-5">
              FIZZORA<span className="text-white">.</span>
            </h2>

            <p className="leading-relaxed text-gray-400 mb-5">
              Feel the fizz, taste the happiness!
              Bringing refreshing flavors and unforgettable
              moments to every sip.
            </p>

            <p className="text-sm text-gray-500 font-semibold tracking-widest">
              REFRESH YOUR EVERY MOMENT.
            </p>

          </div>


          {/* Quick Links */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">

            <h2 className="title-font font-bold text-white tracking-widest text-sm mb-5">
              QUICK LINKS
            </h2>

            <nav className="list-none mb-10 space-y-3">

              <li>
                <a href="#home" className="hover:text-red-500 transition-colors duration-300">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-red-500 transition-colors duration-300">
                  Our Story
                </a>
              </li>

              <li>
                <a href="#categories" className="hover:text-red-500 transition-colors duration-300">
                  Explore Drinks
                </a>
              </li>

              <li>
                <a href="#moments" className="hover:text-red-500 transition-colors duration-300">
                  Our Moments
                </a>
              </li>

              <li>
                <a href="#testimonials" className="hover:text-red-500 transition-colors duration-300">
                  Testimonials
                </a>
              </li>

            </nav>

          </div>


          {/* Drink Categories */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">

            <h2 className="title-font font-bold text-white tracking-widest text-sm mb-5">
              OUR DRINKS
            </h2>

            <nav className="list-none mb-10 space-y-3">

              <li>
                <a href="#categories" className="hover:text-red-500 transition-colors duration-300">
                  Classic Cola
                </a>
              </li>

              <li>
                <a href="#categories" className="hover:text-red-500 transition-colors duration-300">
                  Orange Blast
                </a>
              </li>

              <li>
                <a href="#categories" className="hover:text-red-500 transition-colors duration-300">
                  Lemon Twist
                </a>
              </li>

              <li>
                <a href="#categories" className="hover:text-red-500 transition-colors duration-300">
                  Berry Fizz
                </a>
              </li>

              <li>
                <a href="#categories" className="hover:text-red-500 transition-colors duration-300">
                  All Flavors
                </a>
              </li>

            </nav>

          </div>


          {/* Newsletter */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mb-10">

            <h2 className="title-font font-bold text-white tracking-widest text-sm mb-5">
              STAY IN THE LOOP
            </h2>

            <p className="text-gray-400 mb-4 leading-relaxed">
              Get the latest flavors, exciting updates
              and exclusive offers straight to your inbox!
            </p>

            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                alert("Thanks for joining the FIZZORA family!")
              }}
            >

              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full bg-[#111111] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-red-600 transition-colors duration-300"
              />

              <button
                type="submit"
                className="w-full bg-red-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 transition-all duration-300 hover:shadow-lg hover:shadow-red-600/30"
              >
                Subscribe Now →
              </button>

            </form>

            <p className="text-gray-600 text-xs mt-3">
              No spam. Just refreshing updates!
            </p>

          </div>

        </div>

      </div>


      {/* Bottom Footer */}
      <div className="bg-[#101010] border-t border-gray-800">

        <div className="container px-5 py-7 mx-auto flex items-center sm:flex-row flex-col">

          {/* Logo */}
          <a
            href="#home"
            className="flex title-font font-bold items-center justify-center text-white"
          >

            <span className="text-2xl text-red-600 tracking-wider">
              FIZZORA.
            </span>

          </a>


          {/* Copyright */}
          <p className="text-sm text-gray-500 sm:ml-6 sm:mt-0 mt-4">
            © 2026 FIZZORA — All Rights Reserved.
          </p>


          {/* Social Media */}
          <span className="inline-flex sm:ml-auto sm:mt-0 mt-5 justify-center sm:justify-start gap-5">

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-gray-400 hover:text-red-500 transition-colors duration-300"
            >
              <svg
                fill="currentColor"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>


            {/* Twitter */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="text-gray-400 hover:text-red-500 transition-colors duration-300"
            >
              <svg
                fill="currentColor"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>


            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-400 hover:text-red-500 transition-colors duration-300"
            >
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <path d="M17.5 6.5h.01" />
              </svg>
            </a>


            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-red-500 transition-colors duration-300"
            >
              <svg
                fill="currentColor"
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

          </span>

        </div>

      </div>

    </footer>
  )
}

export default Footer
