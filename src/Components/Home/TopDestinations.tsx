import { useState } from 'react';
import { StarIcon, MapPinIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {Link} from "react-router-dom";

const TopDestinations = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [activeFilter, setActiveFilter] = useState('All');

  const destinations = [
    {
      id: 1,
      name: "Arugam Bay, Sri Lanka",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753253389/12_Best_Things_to_Do_in_Ahangama_Sri_Lanka_xonaw2.jpg",
      rating: 4.8,
      price: 680,
      reviews: 890,
      link: "arugambay",
      tags: ["Beach" ,  "Popular"]
    },
    {
      id: 2,
      name: "Wilpattu National Park, Sri Lanka",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156349/Tiger_d1rirk.jpg",
      rating: 4.8,
      price: 980,
      reviews: 864,
      link: "Willpattu",
      tags: ["Adventure", "Popular", "Luxury"]
    },
    {
      id: 3,
      name: "Ella Highlands, Sri Lanka",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753251783/Ella_Travel_Guide__A_Detailed_Traveler_s_Guide_to_Ella_Sri_Lanka_b7hori.jpg",
      rating: 4.7,
      price: 620,
      reviews: 543,
      link: "Ella",
      tags: [ "Hiking", "Adventure"]
    },
    {
      id: 4,
      name: "Galle Fort, Sri Lanka",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753251915/ee5c48a3-3cd4-42ca-8140-98d0d7629a45_xxgpmj.jpg",
      rating: 4.6,
      price: 560,
      reviews: 798,
      link:"GalleFort",
      tags: [ "UNESCO", "Cultural"]
    },
    {
      id: 5,
      name: "Ambuluwawa Tower, Sri Lanka",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753252029/Ambuluwawa_Tower_Gampola_Sri_Lanka_j0j61y.jpg",
      rating: 4.9,
      price: 870,
      reviews: 1220,
      link:"Ambuluwawa",
      tags: ["Adventure", "Popular", "Luxury"]
    },
    {
      id: 6,
      name: "Kandy City & Temple of the Tooth",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753255658/Kandy_Sri_Lanka_ksv41t.jpg",
      rating: 4.7,
      price: 690,
      reviews: 940,
      link:"Kandy",
      tags: ["Cultural", "UNESCO", "Popular"]
    },
    {
      id: 7,
      name: "Nuwara Eliya Tea Country",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753252760/naturelovers_sunset_srilanka_nuwaraeliya_nd6dxd.jpg",
      rating: 4.8,
      price: 720,
      reviews: 698,
      link:"NuwaraEliya",
      tags: [ "Colonial", "Popular"]
    },
    {
      id: 8,
      name: "Anuradhapura Ancient City",
      image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753251781/afb82c19-f961-46e3-b118-91da0d06ccf4_uqlgup.jpg",
      rating: 4.9,
      price: 800,
      reviews: 1045,
      link:"/tours/anuradapuratown",
      tags: [ "UNESCO", "Cultural", "Popular"]
    }
  ];



  const filters = ['All', 'Popular', 'Adventure', 'Luxury', 'Cultural'];

  const filteredDestinations = activeFilter === 'All'
    ? destinations
    : destinations.filter(dest => dest.tags.includes(activeFilter));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants : any = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section id='destinations' className="py-20 bg-gradient-to-b from-blue-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Top Destinations
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Discover handpicked destinations that travelers love
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
                <motion.button
                    key={filter}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                        activeFilter === filter
                            ? 'bg-[#e68217] text-white shadow-lg'
                            : 'text-gray-700 bg-white/70 backdrop-blur-md border border-white/30 shadow-sm hover:bg-white/90 hover:shadow-md hover:text-[#e68217]'
                    }`}
                >
                  {filter}
                </motion.button>
            ))}
          </div>
        </motion.div>

        {filteredDestinations.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredDestinations.map((destination) => (
              <motion.div
                key={destination.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r bg-[#e68217] rounded-xl blur opacity-0 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative h-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 group-hover:shadow-xl transition-all duration-300">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src={destination.image}
                      alt={destination.name}
                    />
                    <div style={{backgroundColor:'rgba(0,0,0,0.4'}} className="absolute inset-0  via-transparent to-transparent p-4 flex flex-col justify-between">
                      <div className="flex flex-wrap gap-2">
                        {destination.tags.map(tag => (
                            <motion.span
                                key={tag}
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="px-3 py-1 text-white text-xs font-semibold rounded-full backdrop-blur-md bg-white/20 border border-white/30 shadow-sm hover:bg-white/30 hover:shadow-md transition-all duration-200"
                            >
                              {tag}
                            </motion.span>
                        ))}
                      </div>
                      <h3 className="text-xl font-bold text-white">{destination.name}</h3>
                    </div>
                    <button className="absolute top-12 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <MapPinIcon className="h-5 w-5 text-[#e68217]" />
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-5 w-5 ${i < Math.floor(destination.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {destination.rating} ({destination.reviews.toLocaleString()})
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-right">
                        <Link to={destination.link || '#'}>
                          <button className="mt-1 text-[#e68217] hover:text-orange-700 text-sm font-medium flex items-center">
                            Explore <ArrowRightIcon className="h-4 w-4 ml-1" />
                          </button>
                        </Link>

                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-gray-500">No destinations found for this filter.</p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <button className="inline-flex items-center px-8 py-4 border border-transparent text-sm font-semibold rounded-full shadow-lg text-white bg-[#e68217] transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            View All Travel Packages
            <svg className="ml-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default TopDestinations;