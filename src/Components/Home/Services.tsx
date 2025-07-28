import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Services = () => {
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true
    });

    const services = [
        {
            title: "TOURS",
            description: "We craft extraordinary experiences that immerse you in culture and explore breathtaking landscapes.",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753170207/Sri_Lanka_den3fi.jpg",
            cta: "Explore Tours"
        },
        {
            title: "TAXI SERVICE",
            description: "Reliable transportation with punctual drivers, tailored to your preferences.",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753170101/tuktuk.jpg",
            cta: "Book Ride"
        },
        {
            title: "SAFARI",
            description: "Transform your wildlife dreams into reality with our guided adventures.",
            image: "https://res.cloudinary.com/dd1wrgirm/image/upload/w_500/v1753156124/Safari_onx5zz.jpg",
            cta: "Start Adventure"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants : any = {
        hidden: { y: 60, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 200,
                damping: 20
            }
        }
    };

    const fadeInVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
    };

    return (
        <section
            className="relative py-20 px-4 sm:px-6 lg:px-8 min-h-[600px] overflow-hidden"
            id="services"
            ref={ref}
        >
            <div
                className="absolute inset-0 bg-cover bg-center z-0 bg-fixed"
                style={{
                    backgroundImage: "url(https://res.cloudinary.com/dd1wrgirm/image/upload/v1753167513/Urlaub_in_S%C3%BCdtirol__8_Highlights_Tipps_f%C3%BCr_einen_Urlaub_in_der_Region_rund_um_Meran_und_Vinschgau_in_S%C3%BCdtirol_-_OurTravelWanderlust_h00abd.jpg)"
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/60"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.7)_70%)]"></div>
            </div>

            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-[#e68217]/10 blur-3xl animate-float-slow"></div>
                <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-amber-400/10 blur-3xl animate-float-medium"></div>
                <div className="absolute bottom-1/4 right-1/3 w-28 h-28 rounded-full bg-[#e68217]/10 blur-3xl animate-float-fast"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="text-center mb-16"
                >
                    <motion.p
                        variants={fadeInVariants}
                        className="text-sm font-semibold tracking-wider text-amber-400 uppercase mb-3"
                    >
                        First-class Professionals
                    </motion.p>
                    <motion.h2
                        variants={itemVariants}
                        className="text-4xl font-bold text-white sm:text-5xl"
                    >
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Premium Services</span>
                    </motion.h2>
                    <motion.div
                        variants={fadeInVariants}
                        className="mt-6"
                    >
                        <div className="inline-block w-16 h-1 bg-amber-500 rounded-full" />
                        <div className="inline-block w-3 h-1 bg-amber-400 rounded-full ml-1" />
                        <div className="inline-block w-1 h-1 bg-amber-300 rounded-full ml-1" />
                    </motion.div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="group relative"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl blur opacity-0 group-hover:opacity-75 transition duration-300"></div>
                            <div className="relative h-full bg-gray-900/30 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/50 group-hover:border-amber-500/30 transition-all duration-300">
                                <div className="relative h-48 overflow-hidden">
                                    <motion.img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover"
                                        initial={{ scale: 1 }}
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.7 }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                                    <p className="text-gray-300 mb-5">{service.description}</p>
                                    <motion.button
                                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium rounded-md hover:from-amber-600 hover:to-amber-700 transition-all group-hover:shadow-lg group-hover:shadow-amber-500/20"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        {service.cta}
                                        <motion.svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4 ml-2"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{ repeat: Infinity, duration: 1.5 }}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </motion.svg>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="mt-16 text-center"
                >
                    <motion.button
                        className="inline-flex items-center px-6 py-3 border border-amber-400/30 text-amber-400 text-sm font-medium rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 hover:from-amber-500/20 hover:to-amber-600/20 hover:border-amber-400/50 hover:text-amber-300 transition-all shadow-sm hover:shadow-amber-500/10"
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0px 5px 15px rgba(245, 158, 11, 0.2)"
                        }}
                        whileTap={{ scale: 0.98 }}
                    >
                        View All Services
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </motion.button>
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
                @keyframes float-fast {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    50% { transform: translateY(-10px) translateX(5px); }
                }
                .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
                .animate-float-medium { animation: float-medium 6s ease-in-out infinite; }
                .animate-float-fast { animation: float-fast 4s ease-in-out infinite; }
            `}</style>
        </section>
    );
};

export default Services;