
import React from 'react'

const Story = () => {
  return (
    <section className="text-gray-300 body-font bg-black">

      <div className="container px-5 py-24 mx-auto flex flex-col">

        <div className="lg:w-4/5 mx-auto">

          {/* Story Banner Image */}
          <div className="rounded-2xl h-64 md:h-96 overflow-hidden shadow-2xl shadow-red-900/20">

            <img
              alt="FIZZORA refreshing beverage"
              className="object-cover object-center h-full w-full"
              src="Fizzora-story.png"
            />

          </div>


          {/* Story Content */}
          <div className="flex flex-col sm:flex-row mt-12">


            {/* Left Side - Brand Introduction */}
            <div className="sm:w-1/3 text-center sm:pr-8 sm:py-8">

              {/* Brand Icon */}
              <div className="w-20 h-20 rounded-full inline-flex items-center justify-center bg-red-600 text-white">

                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 3h8l-1 18H9L8 3z"></path>
                  <path d="M8.5 10h7"></path>
                  <path d="M10 3V1"></path>
                  <path d="M14 3V1"></path>
                </svg>

              </div>


              <div className="flex flex-col items-center text-center justify-center">

                <h2 className="font-bold title-font mt-5 text-white text-2xl">
                  FIZZORA
                </h2>

                <div className="w-16 h-1 bg-red-600 rounded mt-3 mb-5"></div>

                <p className="text-base leading-relaxed text-gray-400">
                  Bringing people together with refreshing flavors,
                  sparkling moments and happiness in every sip.
                </p>

                <h3 className="text-red-500 font-bold tracking-widest text-sm mt-6">
                  SIP THE HAPPINESS!
                </h3>

              </div>

            </div>


            {/* Right Side - Our Story */}
            <div className="sm:w-2/3 sm:pl-8 sm:py-8 sm:border-l border-gray-800 sm:border-t-0 border-t mt-5 pt-8 sm:mt-0 text-center sm:text-left">

              <h2 className="text-red-500 font-bold tracking-widest text-sm mb-3">
                WHO WE ARE
              </h2>

              <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                More Than A Drink,
                <span className="text-red-600"> It's A Feeling.</span>
              </h1>


              <p className="leading-relaxed text-lg mb-5 text-gray-400">

                At FIZZORA, we believe that happiness comes in
                the little moments. A refreshing sip, a good laugh,
                a fun hangout with friends or a celebration with
                your favorite people.

              </p>


              <p className="leading-relaxed text-lg mb-6 text-gray-400">

                That's why we bring you exciting flavors, refreshing
                fizz and unforgettable experiences. From the classic
                taste of cola to fruity and citrusy sensations,
                every FIZZORA drink is made to add a little sparkle
                to your everyday moments.

              </p>


              <p className="leading-relaxed text-lg mb-8 text-gray-400">

                Whether you're chilling with friends, enjoying a
                sunny afternoon or celebrating life's little wins,
                make every moment a FIZZORA moment!

              </p>


              {/* Learn More Button */}
              <a
                href="#categories"
                className="inline-flex items-center bg-red-600 text-white px-7 py-3 rounded-full font-semibold hover:bg-red-700 transition-all duration-300 hover:scale-105"
              >
                Explore Our Drinks

                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-5 h-5 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Story
