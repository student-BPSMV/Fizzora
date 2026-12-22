
import React from 'react'

const Testimonials = () => {

  const reviews = [
    {
      id: 1,
      name: "Sneha Kapoor",
      role: "College Student",
      image: "/images/customer1.jpg",
      review: "FIZZORA is my go-to drink! The taste is amazing and it instantly lifts my mood. Perfect for every hangout!"
    },
    {
      id: 2,
      name: "Rohan Mehta",
      role: "Software Engineer",
      image: "/images/customer2.jpg",
      review: "Classic Cola is simply the best! Refreshing, bubbly and full of flavor. FIZZORA makes every moment special."
    },
    {
      id: 3,
      name: "Diya Sharma",
      role: "Content Creator",
      image: "/images/customer3.jpg",
      review: "Orange Blast is pure happiness! A burst of flavor that makes every moment brighter. Absolutely love it!"
    }
  ]

  return (
    <section className="bg-black text-gray-300 body-font">

      <div className="container px-5 py-24 mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col text-center w-full mb-16">

          <h2 className="text-red-600 font-bold tracking-[0.3em] text-sm mb-4">
            WHAT OUR CUSTOMERS SAY
          </h2>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            Real People. Real{" "}
            <span className="text-red-600">Refreshment.</span>
          </h1>

          <p className="lg:w-2/3 mx-auto text-lg leading-relaxed text-gray-400">
            From casual sips to big celebrations, here's what
            our FIZZORA fans have to say.
          </p>

        </div>


        {/* Testimonial Cards */}
        <div className="flex flex-wrap -m-4">

          {reviews.map((item) => (

            <div key={item.id} className="lg:w-1/3 md:w-1/2 w-full p-4">

              <div className="h-full bg-[#101010] border border-gray-800 rounded-2xl p-8 text-center
              hover:border-red-600 hover:shadow-lg hover:shadow-red-600/20
              hover:-translate-y-2 transition-all duration-500">

                {/* Customer Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 mx-auto mb-7 rounded-full object-cover border-4 border-red-600"
                />


                {/* Quote Icon */}
                <div className="text-red-600 text-5xl font-bold leading-none mb-4">
                  "
                </div>


                {/* Stars */}
                <div className="flex justify-center gap-1 mb-5">

                  {[1, 2, 3, 4, 5].map((star) => (

                    <svg
                      key={star}
                      className="w-5 h-5 fill-red-600 text-red-600"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>

                  ))}

                </div>


                {/* Customer Review */}
                <p className="text-gray-300 text-base leading-relaxed mb-7 min-h-[100px]">
                  "{item.review}"
                </p>


                {/* Divider */}
                <div className="w-16 h-1 bg-red-600 mx-auto rounded-full mb-5"></div>


                {/* Customer Details */}
                <h2 className="text-white font-bold text-xl mb-2">
                  {item.name}
                </h2>

                <p className="text-gray-500 text-sm tracking-wide">
                  {item.role}
                </p>

              </div>

            </div>

          ))}

        </div>


        {/* Bottom Text */}
        <div className="text-center mt-16">

          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Your Love Makes Us{" "}
            <span className="text-red-600">Fizz!</span>
          </h2>

          <p className="text-gray-500 mt-3 text-sm tracking-widest">
            THANK YOU FOR BEING PART OF THE FIZZORA FAMILY.
          </p>

        </div>

      </div>

    </section>
  )
}

export default Testimonials
