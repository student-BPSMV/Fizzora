
import React from 'react'

const Moments = () => {
  return (
    <section className="text-gray-300 body-font bg-black">

      <div className="container px-5 py-24 mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col text-center w-full mb-20">

          <h2 className="text-red-500 font-bold tracking-[0.3em] text-sm mb-4">
            LIFE IS BETTER WITH FIZZORA
          </h2>

          <h1 className="sm:text-5xl text-3xl font-extrabold title-font mb-5 text-white">
            Moments That{" "}
            <span className="text-red-600">Matter</span>
          </h1>

          <p className="lg:w-2/3 mx-auto leading-relaxed text-lg text-gray-400">
            From crazy hangouts to unforgettable celebrations,
            FIZZORA makes every little moment extra special.
            Open a drink, share a smile and enjoy the fizz!
          </p>

        </div>


        {/* Moments Cards */}
        <div className="flex flex-wrap -m-4 text-center">


          {/* Card 1 */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">

            <div className="border border-gray-800 bg-[#111111] px-4 py-8 rounded-2xl hover:border-red-600 hover:-translate-y-2 transition-all duration-300 group">

              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                className="text-red-600 w-14 h-14 mb-4 inline-block group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
              >
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 00-3-3.87"></path>
                <path d="M16 3.13a4 4 0 010 7.75"></path>
              </svg>

              <h2 className="title-font font-bold text-xl text-white mb-3">
                Friends & Fun
              </h2>

              <p className="leading-relaxed text-gray-400 text-sm">
                Good friends, great conversations and
                your favorite FIZZORA drink.
              </p>

            </div>
          </div>


          {/* Card 2 */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">

            <div className="border border-gray-800 bg-[#111111] px-4 py-8 rounded-2xl hover:border-red-600 hover:-translate-y-2 transition-all duration-300 group">

              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                className="text-red-600 w-14 h-14 mb-4 inline-block group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l2.4 7.3L22 12l-7.6 2.7L12 22l-2.4-7.3L2 12l7.6-2.7L12 2z"></path>
              </svg>

              <h2 className="title-font font-bold text-xl text-white mb-3">
                Party Vibes
              </h2>

              <p className="leading-relaxed text-gray-400 text-sm">
                Turn up the music, bring your people
                together and let every celebration sparkle.
              </p>

            </div>
          </div>


          {/* Card 3 */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">

            <div className="border border-gray-800 bg-[#111111] px-4 py-8 rounded-2xl hover:border-red-600 hover:-translate-y-2 transition-all duration-300 group">

              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                className="text-red-600 w-14 h-14 mb-4 inline-block group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3l1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3l1.42-1.42"></path>
              </svg>

              <h2 className="title-font font-bold text-xl text-white mb-3">
                Summer Refresh
              </h2>

              <p className="leading-relaxed text-gray-400 text-sm">
                Sunny days, chilled drinks and refreshing
                flavors to make your summer unforgettable.
              </p>

            </div>
          </div>


          {/* Card 4 */}
          <div className="p-4 md:w-1/4 sm:w-1/2 w-full">

            <div className="border border-gray-800 bg-[#111111] px-4 py-8 rounded-2xl hover:border-red-600 hover:-translate-y-2 transition-all duration-300 group">

              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                className="text-red-600 w-14 h-14 mb-4 inline-block group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
              >
                <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 00-.1-7.8z"></path>
              </svg>

              <h2 className="title-font font-bold text-xl text-white mb-3">
                Everyday Joy
              </h2>

              <p className="leading-relaxed text-gray-400 text-sm">
                Because even the smallest everyday moments
                deserve a little fizz and happiness.
              </p>

            </div>
          </div>


        </div>


        {/* Bottom Tagline */}
        <div className="text-center mt-16">

          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Make Every Sip a{" "}
            <span className="text-red-600">Celebration!</span>
          </h2>

          <p className="text-gray-500 mt-3 tracking-widest text-sm">
            SIP THE FIZZ. FEEL THE MOMENT.
          </p>

        </div>

      </div>

    </section>
  )
}

export default Moments
