import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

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

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants: { [key: string]: any } = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 20,
                duration: 0.6 as const
            }
        }
    };

    const cardHoverVariants  = {
        hover: {
            y: -8,
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.25)",
            transition: {
                duration: 0.3,
                ease: "easeOut" as const
            }
        }
    };

    const tours = [
        {
            id: 1,
            title: "ANURADHAPURA DAY TOUR",
            subtitle: "Explore Sri Lanka’s Ancient Capital",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433296/85675971-acb3-4d22-b1a5-6b62b37b6e67_ilckhx.jpg",
            link: "/tours/anuradapuratown",
            duration: "1 Day",
            price: "$25 - $28",
            highlights: [
                "Sacred Sri Maha Bodhi Tree",
                "Ancient Dagobas & Temples",
                "UNESCO World Heritage Site",
                "Personal Guide & Private Vehicle",
                "Morning and Afternoon Tour Options"
            ]
        }
,
        {
            id: 2,
            title: "12 DAYS CLASSIC TOUR",
            subtitle: "Explore Culture, Nature & Beaches",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433372/download_fej6ha.jpg",
            link: "/tours/12-days-classic",
            duration: "12 Days",
            price: "$600",
            highlights: [
                "Wilpattu Safari & Anuradhapura Heritage",
                "Trincomalee & Pigeon Island Snorkeling",
                "Sigiriya Rock & Dambulla Caves",
                "Elephant Safari & Traditional Cooking",
                "Scenic Train Ride to Nuwara Eliya & Ella",
                "Southern Beaches: Hiriketiya, Ahangama, Weligama"
            ]
        }
,
        {
            id: 3,
            title: "05 DAYS SIGHTSEEING",
            subtitle: "5 Days Cultural & Nature Escape",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433901/dream_holiday_srilanka_manifest_szutlb.jpg",
            link: "/tours/five-days",
            duration: "5 Days",
            price: "$320",
            highlights: [
                "Sigiriya & Elephant Safari",
                "Polonnaruwa Ancient City",
                "Kandy Cultural Hub",
                "Scenic Train to Ella",
                "Departure from Colombo"
            ]
        }
,
        {
            id: 4,
            title: "NATURE TOUR",
            subtitle: "20 Days of Wildlife, Heritage & Coastline",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433221/be3dd213-75ab-4eef-bc48-9baf64f3c480_feyppf.jpg",
            link: "/tours/twenty-days",
            duration: "20 Days",
            price: "$950",
            highlights: [
                "Wilpattu Safari & Anuradhapura Heritage",
                "Trincomalee Beaches & Coral Islands",
                "Sigiriya Rock Fortress & Mihinthale Sunset",
                "Kandy Temple & Scenic Train Rides",
                "Ella Adventures & Nuwara Eliya Hills",
                "Southern Beaches: Hiriketiya, Mirissa, Weligama",
                "Galle Fort & Coastal Heritage"
            ]
        }
,
        {
            id: 5,
            title: "CULTURE TOUR",
            subtitle: "8 Days Culture Tour across Sri Lanka",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433092/If_you_are_headed_to_Sri_Lanka_make_sure_to_check_czjxd7.jpg",
            link: "/tours/eight-days",
            duration: "8 Days",
            price: "$480",
            highlights: [
                "Colombo Arrival",
                "Anuradhapura",
                "Sigiriya Rock Fortress",
                "Kandy Cultural City",
                "Scenic Train to Ella",
                "Ella Adventure",
                "Galle & Southern Coast",
                "Departure from Colombo"
            ]
        }
,
        {
            id: 6,
            title: "WILPATTU SAFARI",
            subtitle: "Jeep Wildlife Adventure in Wilpattu National Park",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433838/Sri_lanka__kaksmy.jpg",
            link: "/tours/wilpattu",
            duration: "1 Day",
            price: "$50 - $120",
            highlights: [
                "Morning & Evening Safari Options",
                "Over 350 Leopards in the Park",
                "Bird Watching & Nature Trails",
                "Half-Day & Full-Day Safari Packages",
                "Includes Private Jeep, Guide, Meals & Water"
            ]
        }

    ];

    return (
        <motion.section
            ref={ref}
            initial="hidden"
            animate={controls}
            className="relative py-20 overflow-hidden"
            id="packages"
        >
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/90 z-10" />
                <img
                    src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753431649/IMG_2365_ya7blv.jpg"
                    alt="Sri Lanka background"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                />
            </div>

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-amber-500/10 blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full bg-amber-400/10 blur-3xl animate-float-medium"></div>
            </div>

            <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <motion.div
                    variants={containerVariants}
                    className="text-center mb-16"
                >
                    <motion.h2
                        variants={itemVariants}
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500">Popular</span> Tour Packages
                    </motion.h2>
                    <motion.div
                        variants={itemVariants}
                        className="w-24 h-1.5 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto rounded-full mb-4"
                    />
                    <motion.p
                        variants={itemVariants}
                        className="mt-4 text-lg text-amber-100 max-w-2xl mx-auto"
                    >
                        Carefully curated Sri Lankan experiences that reveal the island's true beauty
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {tours.map((tour) => (
                        <motion.div
                            key={tour.id}
                            variants={itemVariants}
                            whileHover="hover"
                            className="group relative"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                            <motion.div
                                variants={cardHoverVariants}
                                className="relative h-full flex flex-col bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10"
                            >
                                <div className="relative h-60 overflow-hidden">
                                    <motion.img
                                        src={tour.image}
                                        alt={tour.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-6">
                                        <h3 className="text-xl font-bold text-white">{tour.title}</h3>
                                        <p className="text-amber-300 text-sm font-medium">{tour.subtitle}</p>
                                    </div>
                                    <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                        {tour.duration}
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center gap-1 mb-3">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className="w-5 h-5 text-amber-400"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>

                                    <div className="mb-4">
                                        <h4 className="text-sm font-semibold text-amber-400 mb-2">HIGHLIGHTS</h4>
                                        <ul className="grid grid-cols-2 gap-2">
                                            {tour.highlights.map((highlight, idx) => (
                                                <li key={idx} className="flex items-center gap-2">
                                                    <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    <span className="text-sm text-gray-300">{highlight}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/10">
                                        <div>
                                            <span className="text-xs text-gray-400">STARTING FROM</span>
                                            <p className="text-2xl font-bold text-amber-400">{tour.price}</p>
                                        </div>
                                        <Link to={tour.link} >
                                            <motion.a
                                                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-medium rounded-md transition-all group"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                View Details
                                                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </motion.a>
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="mt-16 text-center"
                >
                    <Link to="/tours">
                        <motion.a
                            className="inline-flex items-center px-6 py-3 border border-amber-400/30 text-amber-400 text-sm font-medium rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 hover:from-amber-500/20 hover:to-amber-600/20 hover:border-amber-400/50 hover:text-amber-300 transition-all shadow-sm hover:shadow-amber-500/10"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0px 5px 15px rgba(245, 158, 11, 0.2)"
                            }}
                            whileTap={{ scale: 0.98 }}
                        >
                            View All Packages
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </motion.a>
                    </Link>
                </motion.div>
            </div>

            <style>{`
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    50% { transform: translateY(-20px) translateX(10px); }
                }
                @keyframes float-medium {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    50% { transform: translateY(-15px) translateX(-15px); }
                }
                .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
                .animate-float-medium { animation: float-medium 6s ease-in-out infinite; }
            `}</style>
        </motion.section>
    );
}

export default Packages;