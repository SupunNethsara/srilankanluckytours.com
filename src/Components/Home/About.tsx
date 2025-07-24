import { useState, useEffect } from "react";
import { motion, useAnimation, type Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";

function About() {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        threshold: 0.2,
        triggerOnce: true,
    });

    const [counters, setCounters] = useState({
        travelers: 0,
        destinations: 0,
    });

    const containerVariants: Variants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                when: "beforeChildren",
                staggerChildren: 0.2,
                duration: 0.8,
                ease: [0.16, 0.77, 0.47, 0.97],
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.16, 0.77, 0.47, 0.97],
            },
        },
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut",
            },
        },
        hover: {
            scale: 1.03,
            y: -5,
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            transition: {
                duration: 0.3,
            },
        },
    };

    const imageVariants: Variants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: [0.16, 0.77, 0.47, 0.97],
            },
        },
    };

    const floatingImageVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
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
        }
    }, [controls, inView]);

    return (
        <div ref={ref} className="w-full h-auto py-7 px-4 sm:px-6 lg:px-8 bg-gradient-to-b bg-white">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="flex flex-col lg:flex-row gap-12"
                    initial="hidden"
                    animate={controls}
                    variants={containerVariants}
                >
                    {/* Images Section */}
                    <motion.div
                        className="w-full lg:w-1/2 relative"
                        variants={containerVariants}
                    >
                        <motion.div
                            className="relative flex justify-center lg:justify-start min-h-[250px] md:min-h-[350px] mt-8 lg:mt-40"
                            variants={containerVariants}
                        >
                            <motion.img
                                src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156345/oliver-sjostrom-SDrAcUDJ-Qg-unsplash_ls01du.jpg"
                                alt="Travel"
                                className="w-full max-w-[280px] sm:max-w-[360px] h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl shadow-xl object-cover border-4 border-white z-10 relative"
                                variants={imageVariants}
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            />
                            <motion.img
                                src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156192/farhath-firous-vo0mwCg5FJc-unsplash_rsusxe.jpg"
                                alt="Travel"
                                className="hidden md:block absolute w-[200px] sm:w-[280px] h-[150px] sm:h-[200px] md:h-[250px] right-4 sm:right-20 top-16 sm:top-24 shadow-lg rounded-2xl border-4 border-white z-20"
                                variants={floatingImageVariants}
                                initial={{ rotate: 3 }}
                                whileHover={{ rotate: 0, scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                                custom={1}
                            />

                            <motion.img
                                src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156206/visit-mirissa-beach_u26jbt.jpg"
                                alt="Travel"
                                className="hidden md:block absolute w-[150px] sm:w-[200px] h-[100px] sm:h-[150px] right-0 top-0 shadow-lg rounded-xl border-4 border-white z-30"
                                variants={floatingImageVariants}
                                initial={{ rotate: -6 }}
                                whileHover={{ rotate: 0, scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                                custom={2}
                            />

                            <motion.div
                                className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-200 rounded-full opacity-70 z-0"
                                variants={{
                                    hidden: { scale: 0 },
                                    visible: {
                                        scale: 1,
                                        transition: { delay: 0.4, type: "spring", stiffness: 100 }
                                    }
                                }}
                            />
                            <motion.div
                                className="absolute -top-6 -right-6 w-36 h-36 bg-amber-200 rounded-full opacity-70 z-0"
                                variants={{
                                    hidden: { scale: 0 },
                                    visible: {
                                        scale: 1,
                                        transition: { delay: 0.5, type: "spring", stiffness: 100 }
                                    }
                                }}
                            />
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="w-full lg:w-1/2 flex flex-col justify-center"
                        variants={containerVariants}
                    >
                        <motion.div
                            className="p-8 sm:p-10 rounded-3xl"
                            variants={itemVariants}
                        >
                            <motion.div variants={itemVariants}>
                                <motion.h2
                                    className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-400 mb-2"
                                    variants={itemVariants}
                                >
                                    We Recommend
                                </motion.h2>
                                <motion.h3
                                    className="text-xl sm:text-2xl font-semibold text-gray-700 mb-6"
                                    variants={itemVariants}
                                >
                                    Beautiful Destinations
                                </motion.h3>
                            </motion.div>

                            <motion.div
                                className="grid grid-cols-2 gap-4 sm:gap-6"
                                variants={containerVariants}
                            >
                                {[
                                    { value: "Every", label: "Month", image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156203/row-1-column-1_sjkwcv.jpg" },
                                    { value: `${counters.travelers}+`, label: "Travelers", image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156224/row-1-column-2_mkcwzn.jpg" },
                                    { value: `${counters.destinations}+`, label: "Destinations", image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156242/row-2-column-1_zzpqbm.jpg" },
                                    { value: "24/7", label: "Support", image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156130/row-2-column-2_v3fssi.jpg" },
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className="relative p-5 sm:p-6 rounded-2xl overflow-hidden group"
                                        variants={cardVariants}
                                        custom={index}
                                        whileHover="hover"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 opacity-90 group-hover:opacity-100 transition-opacity">
                                            <img
                                                src={item.image}
                                                alt=""
                                                className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
                                            />
                                        </div>
                                        <div className="relative z-10">
                                            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                                                {item.value}
                                            </p>
                                            <p className="text-sm sm:text-base text-gray-300 mt-1 sm:mt-2">
                                                {item.label}
                                            </p>
                                        </div>
                                        <div className="absolute inset-0 border border-gray-600 rounded-2xl opacity-50 group-hover:opacity-100 group-hover:border-cyan-400 transition-all" />
                                    </motion.div>
                                ))}
                            </motion.div>

                            <motion.div
                                variants={itemVariants}
                                className="mt-8 sm:mt-10"
                            >
                                <motion.p
                                    className="text-gray-600 font-medium mb-6 leading-relaxed"
                                    variants={itemVariants}
                                >
                                    Welcome to LuckyA Tours, your gateway to unforgettable travel
                                    experiences. We are dedicated to providing you with the best
                                    tours and adventures around the world.
                                </motion.p>
                                <motion.button
                                    className="bg-gradient-to-r from-blue-600 to-cyan-500 font-medium text-white px-6 py-3 rounded-full shadow-lg relative overflow-hidden group"
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)" }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="relative z-10">Explore Our Tours</span>
                                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </motion.button>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

export default About;