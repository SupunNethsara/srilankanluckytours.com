import { useState, useEffect } from "react";
import {
    FiX,
    FiChevronLeft,
    FiChevronRight,
    FiMapPin,
    FiDroplet,
    FiCloud,
} from "react-icons/fi";
import { FaStar, FaMountain, FaTree } from "react-icons/fa";
import { GiTeapot, GiFlowerPot } from "react-icons/gi";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../Home/Fotter.tsx";
import { Link } from "react-router-dom";

const NuwaraEliya = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [activeTab, setActiveTab] = useState<"overview" | "itinerary">(
        "overview"
    );

    const nuwaraEliyaData = {
        name: "Nuwara Eliya",
        title: "Sri Lanka's Little England",
        description:
            "Nestled at 1,868m (6,128ft) above sea level, this picturesque hill station is famous for its tea plantations, colonial architecture, and cool climate. Known as 'Little England', it offers stunning landscapes, waterfalls, and the highest golf course in Asia.",
        tagline: "Tea Country • Colonial Charm • Mountain Views",
        stats: [
            {
                icon: <FiMapPin className="text-amber-500" />,
                label: "Location",
                value: "Central Highlands",
            },
            {
                icon: <FiCloud className="text-amber-500" />,
                label: "Elevation",
                value: "1,868m (6,128ft)",
            },
            {
                icon: <FiDroplet className="text-amber-500" />,
                label: "Climate",
                value: "Cool & Misty (12-21°C)",
            },
        ],
        images: [
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753863969/Explore_the_tea_country_in_Sri_Lanka_and_discover_zvicbq.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753863969/In_the_centre_of_our_sunny_tropical_little_f9df8i.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753863969/f8352913-ea54-4588-a80b-f5fd27f4ba49_bfqjxd.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753863968/Embracing_the_vibes_at_Nuwara_Eliya_%EF%B8%8F_jpiiip.jpg",
        ],
        highlights: [
            "Ceylon tea plantations",
            "Gregory Lake boating",
            "Horton Plains National Park",
            "Victoria Park flower gardens",
            "Colonial-era post office",
        ],
        itinerary: [
            {
                name: "Morning Exploration",
                activities: [
                    {
                        icon: <GiTeapot />,
                        title: "Tea Factory Tour",
                        description: "Visit a working tea factory and plantation",
                    },
                    {
                        icon: <FaTree />,
                        title: "Horton Plains",
                        description: "Trek to World's End viewpoint",
                    },
                ],
            },
            {
                name: "Afternoon Discovery",
                activities: [
                    {
                        icon: <GiFlowerPot />,
                        title: "Victoria Park",
                        description: "Explore the beautiful botanical gardens",
                    },
                    {
                        icon: <FaMountain />,
                        title: "Gregory Lake",
                        description: "Boat ride and lakeside stroll",
                    },
                ],
            },
        ],
        mapEmbedUrl:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.755173995756!2d80.7828643153287!3d6.970658194911151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae381365a7a0aad%3A0x6bb5b7e0d6a9f049!2sNuwara%20Eliya!5e0!3m2!1sen!2slk!4v1620000000000!5m2!1sen!2slk",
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
                prev === 0 ? nuwaraEliyaData.images.length - 1 : prev - 1
            );
        } else {
            setActiveIndex((prev) =>
                prev === nuwaraEliyaData.images.length - 1 ? 0 : prev + 1
            );
        }
    };

    const navigateLightbox = (direction: "prev" | "next") => {
        if (direction === "prev") {
            setLightboxIndex((prev) =>
                prev === 0 ? nuwaraEliyaData.images.length - 1 : prev - 1
            );
        } else {
            setLightboxIndex((prev) =>
                prev === nuwaraEliyaData.images.length - 1 ? 0 : prev + 1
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
                        src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753252760/naturelovers_sunset_srilanka_nuwaraeliya_nd6dxd.jpg"
                        alt="Nuwara Eliya landscape banner"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 z-20 pb-16 px-8 text-center">
                        <motion.h1
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold text-white mb-4"
                        >
                            {nuwaraEliyaData.name}
                        </motion.h1>
                        <motion.p
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-xl text-white/90 max-w-3xl mx-auto mb-6"
                        >
                            {nuwaraEliyaData.tagline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-white/80 text-md max-w-3xl mx-auto leading-relaxed space-y-2"
                        >
                            <p>
                                Experience the cool climate, rolling tea estates, and colonial
                                charm of Sri Lanka's most famous hill station.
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
                            Discover {nuwaraEliyaData.name}
                        </h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            {nuwaraEliyaData.description}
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
                                                    src={nuwaraEliyaData.images[activeIndex]}
                                                    alt={`${nuwaraEliyaData.name} view ${activeIndex + 1}`}
                                                    className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                                                    onClick={() => openLightbox(activeIndex)}
                                                />
                                                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                                                    {nuwaraEliyaData.images.map((_, idx) => (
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
                                                {nuwaraEliyaData.images.map((img, idx) => (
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
                                                    {nuwaraEliyaData.name} At a Glance
                                                </h3>
                                                <div className="grid grid-cols-2 gap-4">
                                                    {nuwaraEliyaData.stats.map((stat, idx) => (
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
                                                    Scenic Highlights
                                                </h3>
                                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {nuwaraEliyaData.highlights.map((highlight, idx) => (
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
                                            src={nuwaraEliyaData.mapEmbedUrl}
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
                        Explore {nuwaraEliyaData.name} on Map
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
                                        {nuwaraEliyaData.itinerary.map((day, index) => (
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
                                Ready to Visit Nuwara Eliya?
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                viewport={{ once: true }}
                                className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
                            >
                                Escape to the cool hills and experience Sri Lanka's tea country.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="flex flex-col sm:flex-row justify-center gap-4"
                            >
                                <button className="px-8 py-4 bg-white text-amber-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                                    Book Hill Country Tour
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
                                src={nuwaraEliyaData.images[lightboxIndex]}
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

export default NuwaraEliya;