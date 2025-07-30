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
        tours: 0,
        countries: 0,
    });

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                when: "beforeChildren",
                staggerChildren: 0.15,
                duration: 0.6,
            },
        },
    };

    const statItemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.16, 0.77, 0.47, 0.97],
            },
        },
        hover: {
            y: -5,
            transition: { duration: 0.3 },
        },
    };

    const progressBarVariants = {
        hidden: { width: 0 },
        visible: {
            width: "100%",
            transition: {
                duration: 1.5,
                ease: "easeOut" as const,
            },
        },
    };

    useEffect(() => {
        if (inView) {
            controls.start("visible");

            const interval = setInterval(() => {
                setCounters((prev) => {
                    const newTravelers = Math.min(prev.travelers + 50, 3000);
                    const newDestinations = Math.min(prev.destinations + 2, 150);
                    const newTours = Math.min(prev.tours + 1, 50);
                    const newCountries = Math.min(prev.countries + 1, 15);

                    if (
                        newTravelers === 3000 &&
                        newDestinations === 150 &&
                        newTours === 50 &&
                        newCountries === 15
                    ) {
                        clearInterval(interval);
                    }

                    return {
                        travelers: newTravelers,
                        destinations: newDestinations,
                        tours: newTours,
                        countries: newCountries,
                    };
                });
            }, 30);

            return () => clearInterval(interval);
        }
    }, [controls, inView]);

    return (
        <div ref={ref} className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    animate={controls}
                    variants={containerVariants}
                    className="relative rounded-2xl p-8 sm:p-12 mb-16 overflow-hidden"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center z-0"
                        style={{
                            backgroundImage: "url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753688988/4c6f73ed-1ff8-46a0-b8ce-b2e902307d29_swnhsj.jpg')"
                        }}
                    />
                    <div className="absolute inset-0 bg-black/40 z-5"></div>

                    <div className="relative z-10 text-center">
                        <motion.h2
                            variants={statItemVariants}
                            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
                        >
                            <span className="text-white">Our Global Reach</span>
                        </motion.h2>
                        <motion.p
                            variants={statItemVariants}
                            className="text-lg text-gray-200 max-w-2xl mx-auto"
                        >
                            Quantifying the exceptional experiences we've delivered to travelers worldwide
                        </motion.p>
                    </div>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                    initial="hidden"
                    animate={controls}
                    variants={containerVariants}
                >
                    {[
                        {
                            value: counters.travelers,
                            suffix: "+",
                            label: "Happy Travelers",
                            icon: (
                                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                </svg>
                            ),
                            color: "bg-[#e68217]",
                        },
                        {
                            value: counters.destinations,
                            suffix: "+",
                            label: "Unique Destinations",
                            icon: (
                                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        fillRule="evenodd"
                                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            ),
                            color: "bg-[#e68217]",
                        },
                        {
                            value: counters.tours,
                            suffix: "+",
                            label: "Curated Tours",
                            icon: (
                                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M8 5a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 5H8zM12 15a1 1 0 100-2H6.414l1.293-1.293a1 1 0 10-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 15H12z" />
                                </svg>
                            ),
                            color: "bg-[#e68217]",
                        },
                        {
                            value: counters.countries,
                            suffix: "+",
                            label: "Countries Covered",
                            icon: (
                                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            ),
                            color: "bg-[#e68217]",
                        },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            variants={statItemVariants}
                            whileHover="hover"
                            className="group"
                        >
                            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 group-hover:border-[#e68217] transition-all h-full">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 rounded-full bg-[#e68217] bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-300">
                                        {stat.icon}
                                    </div>
                                    <div className="text-left">
                                        <motion.p className="text-4xl font-bold text-gray-900">
                                            {stat.value}
                                            <span className="text-[#e68217]">{stat.suffix}</span>
                                        </motion.p>
                                        <p className="text-gray-600 mt-1">{stat.label}</p>
                                    </div>
                                </div>
                                <motion.div
                                    initial="hidden"
                                    animate="visible"
                                    variants={progressBarVariants}
                                    className={`h-1 ${stat.color} bg-opacity-30 rounded-full`}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}

export default About;