
import React from "react";

const Index = () => {

  const drinks = [
    {
      id: 1,
      category: "CLASSIC COLLECTION",
      name: "Classic Cola",
      description:
        "Bold, bubbly and irresistibly refreshing. Experience the original taste of happiness.",
      image: "cola.jpg",
      flavor: "Classic Taste",
      color: "bg-red-600",
    },
    {
      id: 2,
      category: "FRUITY COLLECTION",
      name: "Orange Blast",
      description:
        "A burst of juicy orange flavor with sparkling fizz to brighten up your day.",
      image: "orange.jpg",
      flavor: "Orange Flavor",
      color: "bg-orange-500",
    },
    {
      id: 3,
      category: "CITRUS COLLECTION",
      name: "Lemon Twist",
      description:
        "A cool and refreshing lemon experience with a zesty twist in every sip.",
      image: "lemon.jpg",
      flavor: "Lemon Flavor",
      color: "bg-green-600",
    },
  ];

  return (
    <section className="bg-black text-white body-font py-24">

      <div className="container px-5 mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <h2 className="text-red-500 font-bold tracking-[0.3em] text-sm mb-4">
            DISCOVER THE FIZZ
          </h2>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-5">
            Explore Our{" "}
            <span className="text-red-600">Drinks</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            From timeless classics to exciting new flavors,
            discover your perfect refreshment with FIZZORA.
          </p>

        </div>


        {/* Drinks Cards */}
        <div className="flex flex-wrap -m-4">

          {drinks.map((drink) => (

            <div
              key={drink.id}
              className="p-4 md:w-1/2 lg:w-1/3"
            >

              <div className="h-full bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden group hover:border-red-600 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-red-900/20">

                {/* Product Image */}
                <div className="relative overflow-hidden">

                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-72 object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Category Badge */}
                  <span className="absolute top-5 left-5 bg-black/80 text-white text-xs font-bold tracking-widest px-4 py-2 rounded-full">
                    {drink.category}
                  </span>

                </div>


                {/* Product Details */}
                <div className="p-7">

                  <div className="flex items-center justify-between mb-3">

                    <h2 className="text-2xl font-bold text-white group-hover:text-red-500 transition-colors">
                      {drink.name}
                    </h2>

                    <span className={`w-3 h-3 rounded-full ${drink.color}`}></span>

                  </div>


                  <p className="text-gray-400 leading-relaxed mb-6">
                    {drink.description}
                  </p>


                  {/* Product Flavor */}
                  <div className="flex items-center justify-between border-t border-gray-800 pt-5">

                    <span className="text-gray-500 text-sm">
                      {drink.flavor}
                    </span>

                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-red-500 font-semibold hover:text-white transition-colors duration-300"
                    >
                      Explore More

                      <svg
                        className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 12h14m-7-7l7 7-7 7"
                        />
                      </svg>

                    </a>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>


        {/* Bottom CTA */}
        <div className="text-center mt-16">

          <p className="text-gray-400 mb-6">
            Can't choose your favorite? Try them all!
          </p>

          <button className="bg-red-600 text-white px-9 py-4 rounded-full font-bold hover:bg-red-700 hover:scale-105 transition-all duration-300 shadow-lg shadow-red-600/20">
            Discover All Flavors →
          </button>

        </div>

      </div>

    </section>
  );
};

export default Index;
