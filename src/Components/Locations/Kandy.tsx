import { useState, useEffect } from "react";
import {
    FiX,
    FiChevronLeft,
    FiChevronRight,
    FiMapPin,
    FiClock,
    FiCompass,
} from "react-icons/fi";
import { FaStar, FaMountain, FaLandmark } from "react-icons/fa";
import { GiTempleGate, GiElephant } from "react-icons/gi";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../Home/Fotter.tsx";
import { Link } from "react-router-dom";

const Kandy = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [activeTab, setActiveTab] = useState<"overview" | "itinerary">(
        "overview"
    );

    const kandyData = {
        name: "Kandy",
        title: "Sri Lanka's Cultural Capital",
        description:
            "Nestled among hills in central Sri Lanka, Kandy is a UNESCO World Heritage Site famous for the Temple of the Sacred Tooth Relic, vibrant cultural shows, and its scenic lake. The last capital of the ancient kings' era remains the cultural heart of the island.",
        tagline: "Sacred City • Cultural Hub • Hill Country Beauty",
        stats: [
            {
                icon: <FiMapPin className="text-amber-500" />,
                label: "Location",
                value: "Central Province",
            },
            {
                icon: <FiClock className="text-amber-500" />,
                label: "Elevation",
                value: "500m (1,600 ft)",
            },
            {
                icon: <FiCompass className="text-amber-500" />,
                label: "Status",
                value: "UNESCO World Heritage",
            },
        ],
        images: [
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753863108/Annual_Perahera_held_by_temple_of_sacred_tooth_aen9wc.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156136/temple_pjrq7e.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753863108/the_earth_beneath_my_feet_supporting_every_step_i_ofhqwv.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753863106/58c96570-e305-4cb7-be81-afc56a8ecbaa_p6f9nr.jpg",
        ],
        highlights: [
            "Temple of the Sacred Tooth Relic",
            "Kandy Esala Perahera festival",
            "Scenic Kandy Lake",
            "Traditional Kandyan dance",
            "Royal Botanical Gardens",
        ],
        itinerary: [
            {
                name: "Morning Exploration",
                activities: [
                    {
                        icon: <GiTempleGate />,
                        title: "Temple Visit",
                        description: "Visit the sacred Temple of the Tooth",
                    },
                    {
                        icon: <FaMountain />,
                        title: "Lake Walk",
                        description: "Stroll around the picturesque Kandy Lake",
                    },
                ],
            },
            {
                name: "Afternoon Discovery",
                activities: [
                    {
                        icon: <GiElephant />,
                        title: "Cultural Show",
                        description: "Traditional Kandyan dance performance",
                    },
                    {
                        icon: <FaLandmark />,
                        title: "Botanical Gardens",
                        description: "Explore Peradeniya Royal Botanical Gardens",
                    },
                ],
            },
        ],
        mapEmbedUrl:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.715839448728!2d80.63692531532696!3d7.268570394759491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae366266498acd3%3A0x411a3818a1e03c35!2sKandy!5e0!3m2!1sen!2slk!4v1620000000000!5m2!1sen!2slk",
    };

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
        document.body.style.overflow = "auto";
    };

    const navigateGallery = (direction: "prev" | "next") => {
        if (direction === "prev") {
            setActiveIndex((prev) =>
                prev === 0 ? kandyData.images.length - 1 : prev - 1
            );
        } else {
            setActiveIndex((prev) =>
                prev === kandyData.images.length - 1 ? 0 : prev + 1
            );
        }
    };

    const navigateLightbox = (direction: "prev" | "next") => {
        if (direction === "prev") {
            setLightboxIndex((prev) =>
                prev === 0 ? kandyData.images.length - 1 : prev - 1
            );
        } else {
            setLightboxIndex((prev) =>
                prev === kandyData.images.length - 1 ? 0 : prev + 1
            );
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxOpen) {
                if (e.key === "Escape") closeLightbox();
                if (e.key === "ArrowLeft") navigateLightbox("prev");
                if (e.key === "ArrowRight") navigateLightbox("next");
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [lightboxOpen]);

    return (
        <div>
            <div className="bg-gradient-to-b from-gray-50 to-white">
                <div className="relative h-[80vh] overflow-hidden">
                    <div className="absolute inset-0 bg-black/50 z-10" />
                    <img
                        src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753775586/4b990546-fd65-45c9-819f-3a790d6c60e5_lzfrbi.jpg"
                        alt="Kandy city banner"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 z-20 pb-16 px-8 text-center">
                        <motion.h1
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold text-white mb-4"
                        >
                            {kandyData.name}
                        </motion.h1>
                        <motion.p
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-xl text-white/90 max-w-3xl mx-auto mb-6"
                        >
                            {kandyData.tagline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-white/80 text-md max-w-3xl mx-auto leading-relaxed space-y-2"
                        >
                            <p>
                                Discover the spiritual and cultural heart of Sri Lanka, home to
                                the sacred Tooth Relic and surrounded by misty mountains.
                            </p>
                        </motion.div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Explore {kandyData.name}
                        </h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            {kandyData.description}
                        </p>
                    </motion.div>

                    <div className="flex justify-center mb-12">
                        <div className="inline-flex bg-gray-100 rounded-full p-1">
                            <button
                                onClick={() => setActiveTab("overview")}
                                className={`px-6 py-2 rounded-full transition-colors ${
                                    activeTab === "overview"
                                        ? "bg-amber-500 text-white"
                                        : "text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => setActiveTab("itinerary")}
                                className={`px-6 py-2 rounded-full transition-colors ${
                                    activeTab === "itinerary"
                                        ? "bg-amber-500 text-white"
                                        : "text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                Itinerary
                            </button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === "overview" && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <section className="mb-20">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        <div className="lg:col-span-2">
                                            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
                                                <img
                                                    src={kandyData.images[activeIndex]}
                                                    alt={`${kandyData.name} view ${activeIndex + 1}`}
                                                    className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                                                    onClick={() => openLightbox(activeIndex)}
                                                />
                                                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                                                    {kandyData.images.map((_, idx) => (
                                                        <button
                                                            key={idx}
                                                            onClick={() => setActiveIndex(idx)}
                                                            className={`w-3 h-3 rounded-full transition-all ${
                                                                idx === activeIndex
                                                                    ? "bg-amber-500 w-6"
                                                                    : "bg-white/50"
                                                            }`}
                                                            aria-label={`View image ${idx + 1}`}
                                                        />
                                                    ))}
                                                </div>
                                                <button
                                                    onClick={() => navigateGallery("prev")}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
                                                >
                                                    <FiChevronLeft className="w-6 h-6 text-gray-800" />
                                                </button>
                                                <button
                                                    onClick={() => navigateGallery("next")}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
                                                >
                                                    <FiChevronRight className="w-6 h-6 text-gray-800" />
                                                </button>
                                            </div>

                                            <div className="mt-6 grid grid-cols-4 gap-4">
                                                {kandyData.images.map((img, idx) => (
                                                    <div
                                                        key={idx}
                                                        className={`relative rounded-xl overflow-hidden cursor-pointer transition-all ${
                                                            idx === activeIndex
                                                                ? "ring-4 ring-amber-500"
                                                                : "hover:ring-2 hover:ring-amber-300"
                                                        }`}
                                                        onClick={() => setActiveIndex(idx)}
                                                    >
                                                        <img
                                                            src={img}
                                                            alt={`Thumbnail ${idx + 1}`}
                                                            className="w-full h-24 object-cover"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <motion.div
                                                initial={{ x: 30, opacity: 0 }}
                                                whileInView={{ x: 0, opacity: 1 }}
                                                transition={{ duration: 0.6 }}
                                                viewport={{ once: true }}
                                                className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
                                            >
                                                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                                                    <FiMapPin className="text-amber-500" />
                                                    {kandyData.name} At a Glance
                                                </h3>
                                                <div className="grid grid-cols-2 gap-4">
                                                    {kandyData.stats.map((stat, idx) => (
                                                        <div key={idx} className="flex items-center gap-3">
                                                            <div className="p-2 bg-amber-50 rounded-full">
                                                                {stat.icon}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm text-gray-500">
                                                                    {stat.label}
                                                                </p>
                                                                <p className="font-medium text-gray-900">
                                                                    {stat.value}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>

                                            <motion.div
                                                initial={{ y: 30, opacity: 0 }}
                                                whileInView={{ y: 0, opacity: 1 }}
                                                transition={{ duration: 0.6 }}
                                                viewport={{ once: true }}
                                                className="bg-gradient-to-r from-amber-500 to-amber-600 p-8 rounded-3xl shadow-2xl"
                                            >
                                                <h3 className="text-3xl font-bold text-white mb-6">
                                                    Cultural Highlights
                                                </h3>
                                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {kandyData.highlights.map((highlight, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <div className="flex-shrink-0 mt-1 text-white">
                                                                <FaStar className="text-xl" />
                                                            </div>
                                                            <p className="text-white/90 text-lg">
                                                                {highlight}
                                                            </p>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        </div>
                                    </div>
                                </section>

                                <section className="mb-20">
                                    <motion.div
                                        initial={{ y: 30, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        transition={{ duration: 0.6 }}
                                        viewport={{ once: true }}
                                        className="rounded-3xl overflow-hidden shadow-2xl h-[500px] relative"
                                    >
                                        <iframe
                                            src={kandyData.mapEmbedUrl}
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            className="absolute inset-0"
                                        />
                                        <div className="absolute bottom-6 left-6 bg-white px-4 py-2 rounded-full shadow-lg">
                      <span className="font-medium text-gray-800">
                        Explore {kandyData.name} on Map
                      </span>
                                        </div>
                                    </motion.div>
                                </section>
                            </motion.div>
                        )}

                        {activeTab === "itinerary" && (
                            <motion.div
                                key="itinerary"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 mb-12">
                                    <h3 className="text-3xl font-bold text-gray-900 mb-6">
                                        Suggested Itinerary
                                    </h3>
                                    <div className="space-y-8">
                                        {kandyData.itinerary.map((day, index) => (
                                            <div key={index} className="bg-gray-50 p-6 rounded-lg">
                                                <h4 className="text-xl font-bold text-gray-900 mb-4">
                                                    {day.name}
                                                </h4>
                                                <div className="space-y-4">
                                                    {day.activities.map((activity, idx) => (
                                                        <div key={idx} className="flex items-center gap-4">
                                                            <div className="flex-shrink-0 p-3 bg-amber-100 rounded-full text-amber-600">
                                                                {activity.icon}
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-gray-900">
                                                                    {activity.title}
                                                                </p>
                                                                <p className="text-gray-600">
                                                                    {activity.description}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="bg-gradient-to-r from-amber-500 to-amber-600 py-20 rounded-3xl mt-20">
                        <div className="max-w-4xl mx-auto px-6 text-center">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-4xl font-bold text-white mb-6"
                            >
                                Ready to Experience Kandy?
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                viewport={{ once: true }}
                                className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
                            >
                                Immerse yourself in Sri Lanka's rich cultural heritage.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="flex flex-col sm:flex-row justify-center gap-4"
                            >
                                <button className="px-8 py-4 bg-white text-amber-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                                    Book Cultural Tour
                                </button>
                              <Link to="/Contact">
                                <button className="px-8 py-4 bg-white text-amber-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                                  Contact Us
                                </button>
                              </Link>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {lightboxOpen && (
                    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 text-white hover:text-amber-400 transition-colors"
                        >
                            <FiX className="w-8 h-8" />
                        </button>
                        <button
                            onClick={() => navigateLightbox("prev")}
                            className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 transition-colors"
                        >
                            <FiChevronLeft className="w-10 h-10" />
                        </button>
                        <div className="max-w-6xl max-h-[90vh]">
                            <img
                                src={kandyData.images[lightboxIndex]}
                                alt="Enlarged view"
                                className="max-w-full max-h-[90vh] object-contain"
                            />
                        </div>
                        <button
                            onClick={() => navigateLightbox("next")}
                            className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 transition-colors"
                        >
                            <FiChevronRight className="w-10 h-10" />
                        </button>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Kandy;