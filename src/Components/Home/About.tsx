import { useState, useEffect } from "react";
import { motion, useAnimation, type Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";

function About() {
  const galleryImages = [
    {
      id: 1,
      src: "https://drive.google.com/file/d/1CaACCbhnBM83TwIeuW5eVKWdupEONWaQ/view?usp=drive_link",
      alt: "Travel experience",
      className: "row-span-2",
    },
    {
      id: 2,
      src: "https://drive.google.com/file/d/1SoO7M4R3H-JuTGyE9mkZdM4RI7177N9A/view?usp=drive_link",
      alt: "Beautiful destination",
      className: "col-span-1",
    },
    {
      id: 3,
      src: "https://drive.google.com/file/d/1nGWKTKelxOzGze9TEunJIj81npWR32xP/view?usp=drive_link",
      alt: "Happy travelers",
      className: "col-span-1",
    },
  ];

  const [activeImage, setActiveImage] = useState<
    (typeof galleryImages)[0] | null
  >(null);

  const controls = useAnimation();
  const { ref: statsRef, inView } = useInView({
    threshold: 0.2,
    triggerOnce: false,
  });

  const [counters, setCounters] = useState({
    travelers: 0,
    destinations: 0,
  });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  useEffect(() => {
    if (inView) {
      controls.start("visible");

      const travelersInterval = setInterval(() => {
        setCounters((prev) => {
          const newTravelers = Math.min(prev.travelers + 50, 2000);
          const newDestinations = Math.min(prev.destinations + 3, 100);

          if (newTravelers === 2000 && newDestinations === 100) {
            clearInterval(travelersInterval);
          }

          return {
            travelers: newTravelers,
            destinations: newDestinations,
          };
        });
      }, 30);

      return () => clearInterval(travelersInterval);
    } else {
      controls.start("hidden");
      setCounters({ travelers: 0, destinations: 0 });
    }
  }, [controls, inView]);

  return (
    <div className="w-full h-auto  py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        <motion.div
          className="w-full lg:w-1/2"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 grid-rows-2 gap-4 h-full"
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                custom={index}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)",
                  transition: { duration: 0.3 },
                }}
                className={`relative overflow-hidden rounded-xl shadow-lg border border-gray-700 group ${image.className}`}
                onClick={() => setActiveImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="cursor-pointer absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent flex items-center justify-center">
                  <span className="text-white font-semibold text-lg bg-[#2b80ff]/70 px-6 py-3 rounded-full shadow-lg flex items-center gap-2 transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-[#2b80ff]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path
                        fillRule="evenodd"
                        d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                        clipRule="evenodd"
                      />
                    </svg>View
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          ref={statsRef}
          className="w-full lg:w-1/2 flex flex-col justify-center"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="p-8 sm:p-10 rounded-2xl shadow-lg "
          >
            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gray-800 mb-2"
            >
              We Recommend
            </motion.h2>
            <motion.h3
              variants={itemVariants}
              className="text-3xl sm:text-2xl font-medium text-gray-700 mb-8"
            >
              Beautiful Destinations
            </motion.h3>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-6"
            >
              <motion.div
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                }}
                className="relative p-6 rounded-xl shadow-md border border-gray-700 hover:border-blue-500 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-700">
                  <img
                    src="https://drive.google.com/file/d/1yb_Gasax65yEBIchbZc8g4WGgVTMyLKP/view?usp=drive_link"
                    alt=""
                    className="w-full h-full object-cover opacity-30"
                  />
                </div>
                <div className="relative z-10">
                  <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200">
                    Every
                  </p>
                  <p className="text-lg text-gray-300 mt-2">Month</p>
                </div>
              </motion.div>
              <motion.div
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                }}
                className="relative p-6 rounded-xl shadow-md border border-gray-700 hover:border-blue-500 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-700">
                  <img
                    src="https://drive.google.com/file/d/1t3xXfDkNh1InhqjquuVU0bhLC4Qb2vCP/view?usp=drive_link"
                    alt=""
                    className="w-full h-full object-cover opacity-30"
                  />
                </div>
                <div className="relative z-10">
                  <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200">
                    {counters.travelers}+
                  </p>
                  <p className="text-lg text-gray-300 mt-2">Travelers</p>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                }}
                className="relative p-6 rounded-xl shadow-md border border-gray-700 hover:border-blue-500 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-700">
                  <img
                    src="https://drive.google.com/file/d/1GkGO-_rgLfKwwO4fyH6YHKMLFbeOIalX/view?usp=drive_link"
                    alt=""
                    className="w-full h-full object-cover opacity-30"
                  />
                </div>
                <div className="relative z-10">
                  <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200">
                    {counters.destinations}+
                  </p>
                  <p className="text-lg text-gray-300 mt-2">Destinations</p>
                </div>
              </motion.div>
              <motion.div
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                }}
                className="relative p-6 rounded-xl shadow-md border border-gray-700 hover:border-blue-500 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-700">
                  <img
                    src="https://drive.google.com/file/d/1tMXl5QPr3gF1zZ5d66VUf5N8I7dkrzuA/view?usp=drive_link"
                    alt=""
                    className="w-full h-full object-cover opacity-30"
                  />
                </div>
                <div className="relative z-10">
                  <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200">
                    24/7
                  </p>
                  <p className="text-lg text-gray-300 mt-2">Support</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-10">
              <p className="text-gray font-medium text-700 mb-6">
                Welcome to LuckyA Tours, your gateway to unforgettable travel
                experiences. We are dedicated to providing you with the best
                tours and adventures around the world.
              </p>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#2b80ff] font-medium hover:from-gray-700 hover:to-gray-600 text-gray-100 border border-gray-300 px-6 py-3 rounded-full transition-all shadow-md"
              >
                Explore Our Tours
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      {activeImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-4xl w-full"
          >
            <motion.img
              src={activeImage.src}
              alt={activeImage.alt}
              className="w-full max-h-[90vh] object-contain rounded-lg shadow-2xl border border-gray-800"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            />
            <motion.button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 bg-blue-600/80 hover:bg-blue-600 text-white rounded-full p-2 shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default About;
