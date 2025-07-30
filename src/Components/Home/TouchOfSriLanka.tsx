import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { Link } from "react-router-dom";

function TouchOfSriLanka() {
  const [showAll, setShowAll] = useState(true);

  const destinations = [
    {
      name: "Trincomalee",
      description: "Discover the beautiful beaches and historical sites of Trincomalee on the east coast of Sri Lanka.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753163992/Trincomalee_-_SriLanka_j3sj3q.jpg"
    }
,
    {
      name: "Wilpattu National Park",
      description: "Explore Sri Lanka’s largest national park, home to leopards, sloth bears, and rich birdlife.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156349/Tiger_d1rirk.jpg"
    }
    ,
    {
      name: "Adam's Peak",
      description: "Trek this sacred mountain at dawn to experience breathtaking views.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156123/AdamsSpeek_gcbdp0.jpg"
    },
    {
      name: "Mirissa Whale Watching",
      description: "Marvel at blue whales and dolphins in the Indian Ocean.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753164181/Mirissa_Sri_Lanka_with_Siobhan_zwmdg6.jpg"
    },
    {
      name: "Ella Rock",
      description: "Hike through tea plantations to reach this stunning viewpoint.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753160598/Best_18_Things_to_do_in_Ella_Sri_Lanka_-_FootSteps_lk_cpvk7r.jpg"
    },
    {
      name: "Sigiriya Rock Fortress",
      description: "Ancient rock fortress with frescoes and panoramic views.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753160598/Pidurangala_Rock_Sigiriya_-_What_I_wish_I_knew_before_I_went_gpkrtb.jpg"
    },
    {
      name: "Galle Fort",
      description: "Colonial-era fort with charming streets and ocean views.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753160704/Gallefort_swtvae.jpg"
    },
    {
      name: "Nine Arches Bridge",
      description: "Iconic colonial-era railway bridge amidst lush greenery.",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753160597/Nine_Arch_Bridge_-_Ella_Sri_Lanka_sytllv.jpg"
    }
  ];

  const visibleDestinations = showAll ? destinations : destinations.slice(0, 4);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = (direction: 'up' | 'down') => ({
    hidden: {
      y: direction === 'up' ? 40 : -40,
      opacity: 0,
      scale: 0.95
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      }
    }
  });

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-green-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          ref={ref}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Discover the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e68217] to-orange-300">Nature of Sri Lanka</span>
          </h2>
          <p className="text-md text-gray-600 max-w-2xl mx-auto">
            From misty mountains to golden beaches, Sri Lanka offers unparalleled biodiversity.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 px-2"
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {visibleDestinations.map((destination, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg h-72"
              variants={itemVariants(index % 2 === 0 ? 'up' : 'down')}
              whileHover={{
                y: -5,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10"></div>
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${destination.image})` }}
              />

              <div className="relative h-full flex flex-col justify-end p-5 z-20">
                <Link to = "pakages">
                  <motion.div
                    className="transform transition-all duration-500 group-hover:-translate-y-1"
                    initial={{ y: 10 }}
                    whileHover={{ y: 0 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{destination.name}</h3>
                    <p className="text-gray-200 text-sm mb-4 line-clamp-2">{destination.description}</p>
                    <motion.button
                      className="px-4 py-1.5 backdrop-blur-sm bg-white/10 text-white rounded-full text-sm font-medium hover:bg-white hover:text-black transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Explore
                    </motion.button>
                  </motion.div>
                </Link>

              </div>

              <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white font-medium text-sm border border-white/30 transition-all duration-300 group-hover:bg-yellow-500/80 group-hover:border-yellow-400">
                {index + 1}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {destinations.length > 4 && (
          <div className="text-center mt-10">
            <motion.button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2.5 bg-gradient-to-r bg-[#e68217] text-white rounded-full text-sm font-medium hover:bg-orange-800 transition-all duration-300 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showAll ? 'Show Less' : 'See More'}
            </motion.button>
          </div>
        )}

        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full bg-blue-400/10 blur-xl"
            animate={{
              x: [0, 10, 0],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-cyan-400/10 blur-xl"
            animate={{
              x: [0, -10, 0],
              y: [0, 15, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default TouchOfSriLanka;