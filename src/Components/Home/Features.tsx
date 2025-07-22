import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function Features() {
    const features = [
        {
            number: "01",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
                    <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                    <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
                </svg>
            ),
            title: "Lots of Choices",
            description: "Explore thousands of destinations worldwide with our extensive travel network."
        },
        {
            number: "02",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
                    <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A6.745 6.745 0 0112 12a6.745 6.745 0 016.709 7.498.75.75 0 01-.372.568A12.696 12.696 0 0112 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 01-.372-.568 6.787 6.787 0 011.019-4.38z" clipRule="evenodd" />
                    <path d="M5.082 14.254a8.287 8.287 0 00-1.308 5.135 9.687 9.687 0 01-1.764-.44l-.115-.04a.563.563 0 01-.373-.487l-.01-.121a3.75 3.75 0 013.57-4.047zM20.226 19.389a8.287 8.287 0 00-1.308-5.135 3.75 3.75 0 013.57 4.047l-.01.121a.563.563 0 01-.373.486l-.115.04c-.567.2-1.156.349-1.764.441z" />
                </svg>
            ),
            title: "Best Tour Guide",
            description: "Our certified guides ensure you experience each destination authentically."
        },
        {
            number: "03",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
                </svg>
            ),
            title: "Easy Booking",
            description: "Simple, fast booking process with 24/7 customer support available."
        }
    ];
    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut" as const
            }
        }
    };

    const fadeInUp = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut" as const
            }
        }
    };

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    const [featuresRef, featuresInView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    return (
        <section
            className="relative py-20 px-4 sm:px-6 lg:px-8 min-h-[500px] overflow-hidden"
            id="features"
            ref={ref}
        >
            <div
                className="absolute inset-0 bg-cover bg-center z-0 bg-fixed"
                style={{ backgroundImage: "url(https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156174/sigiriya_a2uwi8.jpg)" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/60"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.7)_70%)]"></div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-blue-500/10 blur-3xl animate-float-slow"></div>
                <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-amber-400/10 blur-3xl animate-float-medium"></div>
                <div className="absolute bottom-1/4 right-1/3 w-28 h-28 rounded-full bg-emerald-400/10 blur-3xl animate-float-fast"></div>
            </div>

            <motion.div
                className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16"
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={container}
            >
                <motion.div
                    className="lg:w-2/5 flex flex-col justify-center"
                    variants={fadeInUp}
                >
                    <div className="flex items-center text-lg font-medium text-yellow-400 mb-3">
                        <span className="inline-block w-8 h-[2px] bg-yellow-400 mr-3"></span>
                        Best Features
                    </div>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        We Provide You <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-amber-200">Best Travel</span> Options
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-lg">
                        Discover the world with our seamless travel experiences designed for modern explorers.
                    </p>

                    <div className="hidden lg:block relative mt-8">
                        <div className="absolute -left-10 -bottom-10 w-32 h-32 border-2 border-blue-400/30 rounded-full animate-pulse-slow"></div>
                        <div className="absolute -left-14 -bottom-14 w-40 h-40 border-2 border-blue-400/20 rounded-full animate-pulse-medium"></div>
                    </div>
                </motion.div>
                <motion.div
                    className="m-8 lg:w-3/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    ref={featuresRef}
                    initial="hidden"
                    animate={featuresInView ? "visible" : "hidden"}
                    variants={container}
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="relative group"
                            variants={item}
                        >
                            <span className="absolute -top-5 -left-5 w-16 h-16 rounded-full bg-white/5 backdrop-blur-lg text-white flex items-center justify-center text-xl font-bold z-10 transition-all duration-500 group-hover:from-amber-400 group-hover:to-amber-600 group-hover:shadow-lg group-hover:shadow-amber-400/30">
                                {feature.number}
                                <span className="absolute inset-0 overflow-hidden rounded-full">
                                    <span className="absolute top-0 left-0 w-1/2 h-full bg-white/20 transform -skew-x-12 -translate-x-[150%] group-hover:animate-shine"></span>
                                </span>
                            </span>

                            <div className="relative h-full bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 transition-all duration-500 group-hover:border-blue-400/50 group-hover:bg-gradient-to-br from-blue-600/20 to-blue-800/20 group-hover:shadow-xl group-hover:shadow-blue-500/10 overflow-hidden">
                                <div className="md:absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,182,255,0.2)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-gradient-to-br from-white to-amber-200  group-hover:text-white group-hover:from-yellow-400 group-hover:to-yellow-600 transition-all duration-500">
                                    {feature.icon}
                                </div>

                                <h3 className="text-xl font-bold mb-3 text-white text-center">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 text-md text-center group-hover:text-white/90 transition-colors duration-300">
                                    {feature.description}
                                </p>

                                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-blue-400/30 rounded-tr-2xl transition-all duration-500 group-hover:border-blue-400"></div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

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
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(1.05); }
                }
                @keyframes pulse-medium {
                    0%, 100% { opacity: 0.2; transform: scale(1); }
                    50% { opacity: 0.4; transform: scale(1.03); }
                }
                @keyframes shine {
                    100% { transform: skewX(-12deg) translateX(350%); }
                }
                .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
                .animate-float-medium { animation: float-medium 6s ease-in-out infinite; }
                .animate-float-fast { animation: float-fast 4s ease-in-out infinite; }
                .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
                .animate-pulse-medium { animation: pulse-medium 4s ease-in-out infinite; }
                .animate-shine { animation: shine 1.5s ease-out; }
            `}</style>
        </section>
    );
}

export default Features;