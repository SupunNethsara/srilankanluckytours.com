import { motion } from 'framer-motion';
import { ShieldCheckIcon, MapIcon, HeartIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

function AboutUs() {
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

    const item : any = {
        hidden: { y: 40, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1] as const
            }
        }
    };

    const fadeInUp :any = {
        hidden: { y: 40, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1] as const
            }
        }
    };

    return (
        <section
            className="relative py-20 px-4 sm:px-6 lg:px-8 min-h-screen overflow-hidden"
            id="about"
        >
            <div
                className="absolute inset-0 bg-cover bg-center z-0 bg-fixed"
                style={{ backgroundImage: "url(https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156350/ElephantBack_lje5gc.jpg)" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.7)_70%)]"></div>
            </div>

            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-blue-500/10 blur-3xl animate-float-slow"></div>
                <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-amber-400/10 blur-3xl animate-float-medium"></div>
                <div className="absolute bottom-1/4 right-1/3 w-28 h-28 rounded-full bg-emerald-400/10 blur-3xl animate-float-fast"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center">
                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={container}
                >
                    <motion.div
                        variants={container}
                        className="space-y-8 px-6"
                    >
                        <motion.div
                            className="text-left"
                            variants={fadeInUp}
                        >
                            <h2 className="text-4xl font-bold text-white sm:text-5xl mb-4">
                                Our Story
                            </h2>
                            <motion.div
                                className="w-24 h-1.5 bg-amber-500 rounded-full mb-8"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            />
                        </motion.div>

                        <motion.h3
                            className="text-3xl font-semibold text-white leading-tight"
                            variants={fadeInUp}
                        >
                            Welcome to <span className="text-amber-400">Safe Lanka Tours</span>
                        </motion.h3>

                        <motion.div
                            className="space-y-6"
                            variants={container}
                        >
                            <motion.p
                                className="text-amber-100 text-lg leading-relaxed"
                                variants={item}
                            >
                                Your trusted travel partner in Sri Lanka! We specialize in personalized tours and reliable taxi services,
                                ensuring a safe and unforgettable journey.
                            </motion.p>

                            <motion.p
                                className="text-amber-100 text-lg leading-relaxed"
                                variants={item}
                            >
                                With in-depth local knowledge and years of experience, we guide you through the island's stunning landscapes,
                                historic sites, pristine beaches, and vibrant culture.
                            </motion.p>
                        </motion.div>

                        <motion.div
                            className="pt-4"
                            variants={fadeInUp}
                        >
                            <p className="text-amber-400 font-medium text-xl italic">
                                Your adventure starts here!
                            </p>
                        </motion.div>

                        <motion.div
                            className="grid grid-cols-2 gap-6 pt-6"
                            variants={container}
                        >
                            <motion.div
                                variants={item}
                                whileHover={{ y: -5, scale: 1.02 }}
                                className="bg-white/10 backdrop-blur-sm p-5 rounded-xl shadow-lg border border-white/20 transition-all duration-300"
                            >
                                <div className="flex items-center mb-3">
                                    <ShieldCheckIcon className="h-6 w-6 text-amber-400 mr-3" />
                                    <h4 className="font-semibold text-white text-base">Safe Travel</h4>
                                </div>
                                <p className="text-amber-100 text-sm">Certified drivers & vehicles</p>
                            </motion.div>

                            <motion.div
                                variants={item}
                                whileHover={{ y: -5, scale: 1.02 }}
                                className="bg-white/10 backdrop-blur-sm p-5 rounded-xl shadow-lg border border-white/20 transition-all duration-300"
                            >
                                <div className="flex items-center mb-3">
                                    <MapIcon className="h-6 w-6 text-amber-400 mr-3" />
                                    <h4 className="font-semibold text-white text-base">Local Experts</h4>
                                </div>
                                <p className="text-amber-100 text-sm">Born & raised in Sri Lanka</p>
                            </motion.div>

                            <motion.div
                                variants={item}
                                whileHover={{ y: -5, scale: 1.02 }}
                                className="bg-white/10 backdrop-blur-sm p-5 rounded-xl shadow-lg border border-white/20 transition-all duration-300"
                            >
                                <div className="flex items-center mb-3">
                                    <HeartIcon className="h-6 w-6 text-amber-400 mr-3" />
                                    <h4 className="font-semibold text-white text-base">Personalized</h4>
                                </div>
                                <p className="text-amber-100 text-sm">Tailored to your needs</p>
                            </motion.div>

                            <motion.div
                                variants={item}
                                whileHover={{ y: -5, scale: 1.02 }}
                                className="bg-white/10 backdrop-blur-sm p-5 rounded-xl shadow-lg border border-white/20 transition-all duration-300"
                            >
                                <div className="flex items-center mb-3">
                                    <GlobeAltIcon className="h-6 w-6 text-amber-400 mr-3" />
                                    <h4 className="font-semibold text-white text-base">24/7 Support</h4>
                                </div>
                                <p className="text-amber-100 text-sm">Always here to help</p>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="relative h-[600px] w-full"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Main Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="absolute w-[400px] h-[400px] rounded-2xl overflow-hidden border-4 border-amber-400/80 top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 z-10 shadow-2xl"
                        >
                            <img
                                src="/IMG_20230603_214301-1.jpg"
                                alt="Main tour guide"
                                className="w-full h-full object-cover"
                            />
                            <motion.div
                                className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-amber-500/90 text-white px-6 py-2 rounded-md shadow-lg"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, duration: 0.6 }}
                            >
                                <p className="font-medium text-base">Since 2010</p>
                            </motion.div>
                        </motion.div>

                        {/* Secondary Images */}
                        <motion.div
                            initial={{ opacity: 0, x: 40, y: -40 }}
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="absolute w-[250px] h-[250px] rounded-xl overflow-hidden border-4 border-white top-20 right-0 z-20 shadow-xl"
                        >
                            <img
                                src="fb-cover-5-1024x748.jpeg"
                                alt="Tour experience"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40, y: 40 }}
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            className="absolute w-[200px] h-[200px] rounded-xl overflow-hidden bottom-20 right-10 z-30 shadow-xl border-2 border-white/80"
                        >
                            <img
                                src="fb-cover-5-1024x748.jpeg"
                                alt="Happy customer"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.9, duration: 0.6 }}
                            className="absolute w-[220px] h-[220px] rounded-xl overflow-hidden top-1/3 left-0 z-0 shadow-xl filter brightness-110"
                        >
                            <img
                                src="fb-cover-5-1024x748.jpeg"
                                alt="Scenic view"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

export default AboutUs;