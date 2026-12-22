
import React from "react";

const LandingPage = () => {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-red-600/20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-700/20 blur-[150px] rounded-full"></div>

      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-6 md:px-16 py-16 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left - Product Image */}
          <div className="relative flex justify-center items-center min-h-[350px] md:min-h-[550px]">

            <div className="absolute w-[350px] h-[350px] md:w-[500px] md:h-[500px] bg-red-600/20 rounded-full blur-3xl"></div>

            <img
              src="image1.jpg"
              alt="FIZZORA Classic Cola with ice and refreshing cola splash"
              className="relative z-10 w-full h-[380px] md:h-[550px] object-cover object-left rounded-2xl"
            />

            {/* Floating Tag */}
            <div className="absolute bottom-8 left-2 md:left-8 z-20 bg-black/80 backdrop-blur-md border border-red-500/40 px-5 py-3 rounded-xl">
              <p className="text-red-500 text-xs tracking-widest font-bold">
                THE ORIGINAL
              </p>
              <p className="text-white font-semibold text-lg">
                Feel The Fizz.
              </p>
            </div>
          </div>

          {/* Right - Content */}
          <div className="relative z-10 lg:pl-8">

            <div className="flex items-center gap-4 mb-5">
              <span className="w-10 h-[2px] bg-red-600"></span>
              <p className="text-red-500 font-bold tracking-[5px] text-sm uppercase">
                Refresh. Rejoice. Repeat.
              </p>
            </div>

            <h1 className="text-3xl md:text-5xl xl:text-8xl font-black leading-[1.05] tracking-tight">
              FEEL
              
              THE
              <span className=" text-red-600 italic">
                 FIZZ.
              </span>
            </h1>

            <h2 className="text-xl md:text-xl font-bold mt-5 text-gray-200">
              Introducing FIZZORA.
            </h2>

            <p className="text-gray-400 text-md leading-8 mt-5 max-w-lg">
              Life deserves a little more sparkle! Experience the bold,
              refreshing taste of FIZZORA. Every sip brings a burst of
              excitement, happiness and unforgettable vibes.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="border border-red-500/50 bg-red-500/10 text-red-400 px-4 py-2 rounded-full text-sm">
                ✦ Bold Flavour
              </span>

              <span className="border border-gray-700 bg-gray-900 text-gray-300 px-4 py-2 rounded-full text-sm">
                ❄ Ultimate Refreshment
              </span>

              <span className="border border-gray-700 bg-gray-900 text-gray-300 px-4 py-2 rounded-full text-sm">
                ✨ Pure Happiness
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-6 mt-10 ">

              <a
                href="#categories"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold text-md shadow-lg shadow-red-600/30 transition duration-300 hover:scale-105"
              >
                Explore Drinks →
              </a>

            </div>

            {/* Bottom Highlight */}
            <div className="flex gap-10 mt-10 pt-7 border-t border-gray-800">

              <div>
                <h3 className="text-xl font-black text-red-500">
                  100%
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Refreshing Vibes
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-red-500">
                  Every
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Sip a Celebration
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-red-500">
                  Always
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Feel the Fizz
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>

    

    </section>
  );
};

export default LandingPage;
