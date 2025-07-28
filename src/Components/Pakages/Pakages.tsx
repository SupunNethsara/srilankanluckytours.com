import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

function Packages() {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    const containerVariants :any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants : any = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 20,
                duration: 0.6
            }
        }
    };

    const cardHoverVariants :any = {
        hover: {
            y: -8,
            boxShadow: "0 15px 20px -5px rgba(0, 0, 0, 0.15)",
            transition: {
                duration: 0.25,
                ease: "easeOut"
            }
        }
    };

    const tours = [
        {
            id: 1,
            title: "ANURADHAPURA DAY TOUR",
            subtitle: "Ancient City Exploration",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433296/85675971-acb3-4d22-b1a5-6b62b37b6e67_ilckhx.jpg",
            link: "#"
        },
        {
            id: 2,
            title: "10 DAYS CLASSIC TOUR",
            subtitle: "Sri Lanka Highlights",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433372/download_fej6ha.jpg",
            link: "#"
        },
        {
            id: 3,
            title: "05 DAYS SIGHTSEEING",
            subtitle: "Quick Adventure",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433901/dream_holiday_srilanka_manifest_szutlb.jpg",
            link: "#"
        },
        {
            id: 4,
            title: "NATURE TOUR",
            subtitle: "Wildlife & Landscapes",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433221/be3dd213-75ab-4eef-bc48-9baf64f3c480_feyppf.jpg",
            link: "#"
        },
        {
            id: 5,
            title: "CULTURE TOUR",
            subtitle: "8 Days Heritage Trail",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433092/If_you_are_headed_to_Sri_Lanka_make_sure_to_check_czjxd7.jpg",
            link: "#"
        },
        {
            id: 6,
            title: "WILPATTU SAFARI",
            subtitle: "Jeep Wildlife Adventure",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433838/Sri_lanka__kaksmy.jpg",
            link: "#"
        }
    ];

    return (
        <motion.section
            ref={ref}
            initial="hidden"
            animate={controls}
            className="relative py-16 overflow-hidden"
        >
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/80 z-10" />
                <img
                    src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753431649/IMG_2365_ya7blv.jpg"
                    alt="Sri Lanka background"
                    className="w-full h-full object-cover object-center"
                />
            </div>

            <div className="container mt-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={containerVariants}
                    className="text-center mb-12"
                >
                    <motion.h2
                        variants={itemVariants}
                        className="text-3xl md:text-4xl font-bold text-white mb-4"
                    >
                        POPULAR TOURS
                    </motion.h2>
                    <motion.div
                        variants={itemVariants}
                        className="w-20 h-1 bg-amber-400 mx-auto rounded-full"
                    />
                    <motion.p
                        variants={itemVariants}
                        className="mt-4 text-base text-amber-100 max-w-xl mx-auto"
                    >
                        Carefully curated Sri Lankan experiences
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {tours.map((tour) => (
                        <motion.div
                            key={tour.id}
                            variants={itemVariants}
                            whileHover="hover"
                            className="group relative overflow-hidden rounded-xl shadow-lg"
                        >
                            <motion.div
                                variants={cardHoverVariants}
                                className="h-full flex flex-col bg-white/5 backdrop-blur-sm border border-white/10"
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <motion.img
                                        src={tour.image}
                                        alt={tour.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-400 ease-out"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-4">
                                        <h3 className="text-lg font-bold text-white">{tour.title}</h3>
                                        <p className="text-amber-300 text-sm font-medium">{tour.subtitle}</p>
                                    </div>
                                </div>
                                <div className="p-4 flex flex-col">
                                    <div className="flex items-center gap-1 mb-3">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className="w-4 h-4 text-amber-400"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <motion.a
                                        href={tour.link}
                                        className="inline-block text-center bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-all"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        View Details
                                    </motion.a>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    );
}

export default Packages;