import { useState, useEffect } from 'react';
import { FiX, FiChevronLeft, FiChevronRight, FiSun ,  FiMapPin, FiUsers, FiGlobe, FiDroplet, FiCalendar } from 'react-icons/fi';
import { FaStar, FaTimes , FaCar  } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from "../../Home/Fotter.tsx";
import {GiTempleGate} from "react-icons/gi";

const AnuradhapuraDayTours = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [activeTab, setActiveTab] = useState<'overview' | 'itinerary' | 'pricing'>('overview');

    const cityData = {
        name: "Anuradhapura",
        title: "A Timeless Heritage",
        description: "Nestled in the heart of Sri Lanka, the ancient city of Anuradhapura stands as a testament to the island's rich history and cultural heritage. This UNESCO World Heritage Site invites travelers to step back in time and witness the wonders of an ancient civilization.",
        tagline: "Ancient Capital • Sacred Sites • UNESCO Heritage",
        stats: [
            { icon: <FiMapPin className="text-amber-500" />, label: "Size", value: "7179 km²" },
            { icon: <FiUsers className="text-amber-500" />, label: "Population", value: "100,862" },
            { icon: <FiGlobe className="text-amber-500" />, label: "Main City", value: "Anuradhapura" },
            { icon: <FiDroplet className="text-amber-500" />, label: "Principal Income", value: "Agriculture" },
            { icon: <FiCalendar className="text-amber-500" />, label: "Language", value: "Sinhala" }
        ],
        images: [
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753700922/4a7ae56f-20b5-473a-bd2a-4c2e98908011_lyfyvv.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753700924/48ddbb9c-5cc2-4573-a1e4-10f145ab77d0_s0o8fe.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753700924/%EF%B8%8F_Piufern_zg7snm.jpg",
            "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753700923/0d487e2e-7511-4b4f-afe0-8ea4cf13d315_ep5pnp.jpg"
        ],
        highlights: [
            "UNESCO World Heritage Site",
            "Sacred Bodhi Tree (oldest documented tree)",
            "Ancient stupas & temples",
            "Sophisticated irrigation systems",
            "Living cultural heritage"
        ],
        tourDetails: {
            options: [
                { name: "Morning Tour", price: "$28", groupPrice: "$25" },
                { name: "Afternoon Tour", price: "$28", groupPrice: "$25" }
            ],
            includes: [
                { icon: <FiMapPin />, text: "Personal tour guide" },
                { icon: <FiUsers />, text: "Private vehicles (tuk tuk, car, van)" },
                { icon: <FiDroplet />, text: "Bottled water" }
            ],
            excludes: [
                "Tourist entrance tickets",
                "Personal expenses"
            ],
            vehicles: [
                { type: "Tuk Tuk", price: "Included" },
                { type: "Car", price: "On request" },
                { type: "Van", price: "On request" }
            ]
        },
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31660.156395518!2d80.383321!3d8.335377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afcf4f99360e159%3A0xc111fe9ebc6dcf0e!2sAnuradhapura%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
    };

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
        document.body.style.overflow = 'auto';
    };

    const navigateGallery = (direction: 'prev' | 'next') => {
        if (direction === 'prev') {
            setActiveIndex(prev => (prev === 0 ? cityData.images.length - 1 : prev - 1));
        } else {
            setActiveIndex(prev => (prev === cityData.images.length - 1 ? 0 : prev + 1));
        }
    };

    const navigateLightbox = (direction: 'prev' | 'next') => {
        if (direction === 'prev') {
            setLightboxIndex(prev => (prev === 0 ? cityData.images.length - 1 : prev - 1));
        } else {
            setLightboxIndex(prev => (prev === cityData.images.length - 1 ? 0 : prev + 1));
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxOpen) {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') navigateLightbox('prev');
                if (e.key === 'ArrowRight') navigateLightbox('next');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxOpen]);

    return (
        <div>
            <div className="bg-gradient-to-b from-gray-50 to-white">
                <div className="relative h-[80vh] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10" />
                    <img
                        src='https://res.cloudinary.com/dd1wrgirm/image/upload/v1753701888/anuradhapura-1363496_1280_hpakx7.jpg'
                        alt='Anuradhapura banner'
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 z-20 pb-16 px-8 text-center">
                        <motion.h1
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold text-white mb-4"
                        >
                            {cityData.name}
                        </motion.h1>
                        <motion.p
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-xl text-white/90 max-w-3xl mx-auto mb-6"
                        >
                            {cityData.tagline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-white/80 text-md max-w-3xl mx-auto leading-relaxed space-y-2"
                        >
                            <p>
                                Discover the spiritual heart of Sri Lanka through a day tour of Anuradhapura — home to sacred temples, ancient stupas, and the oldest living human-planted tree, the Sri Maha Bodhi.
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
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ancient Wonders of Anuradhapura</h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">{cityData.description}</p>
                    </motion.div>

                    <div className="flex justify-center mb-12">
                        <div className="inline-flex bg-gray-100 rounded-full p-1">
                            <button
                                onClick={() => setActiveTab('overview')}
                                className={`px-6 py-2 rounded-full transition-colors ${activeTab === 'overview' ? 'bg-amber-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => setActiveTab('itinerary')}
                                className={`px-6 py-2 rounded-full transition-colors ${activeTab === 'itinerary' ? 'bg-amber-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
                            >
                                Itinerary
                            </button>
                            <button
                                onClick={() => setActiveTab('pricing')}
                                className={`px-6 py-2 rounded-full transition-colors ${activeTab === 'pricing' ? 'bg-amber-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
                            >
                                Pricing
                            </button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'overview' && (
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
                                                    src={cityData.images[activeIndex]}
                                                    alt={`${cityData.name} view ${activeIndex + 1}`}
                                                    className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                                                    onClick={() => openLightbox(activeIndex)}
                                                />
                                                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                                                    {cityData.images.map((_, idx) => (
                                                        <button
                                                            key={idx}
                                                            onClick={() => setActiveIndex(idx)}
                                                            className={`w-3 h-3 rounded-full transition-all ${idx === activeIndex ? 'bg-amber-500 w-6' : 'bg-white/50'}`}
                                                            aria-label={`View image ${idx + 1}`}
                                                        />
                                                    ))}
                                                </div>
                                                <button
                                                    onClick={() => navigateGallery('prev')}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
                                                >
                                                    <FiChevronLeft className="w-6 h-6 text-gray-800" />
                                                </button>
                                                <button
                                                    onClick={() => navigateGallery('next')}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
                                                >
                                                    <FiChevronRight className="w-6 h-6 text-gray-800" />
                                                </button>
                                            </div>

                                            <div className="mt-6 grid grid-cols-4 gap-4">
                                                {cityData.images.map((img, idx) => (
                                                    <div
                                                        key={idx}
                                                        className={`relative rounded-xl overflow-hidden cursor-pointer transition-all ${idx === activeIndex ? 'ring-4 ring-amber-500' : 'hover:ring-2 hover:ring-amber-300'}`}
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
                                                    {cityData.name} At a Glance
                                                </h3>
                                                <div className="grid grid-cols-2 gap-4">
                                                    {cityData.stats.map((stat, idx) => (
                                                        <div key={idx} className="flex items-center gap-3">
                                                            <div className="p-2 bg-amber-50 rounded-full">
                                                                {stat.icon}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm text-gray-500">{stat.label}</p>
                                                                <p className="font-medium text-gray-900">{stat.value}</p>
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
                                                <h3 className="text-3xl font-bold text-white mb-6">Cultural Highlights</h3>
                                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {cityData.highlights.map((highlight, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <div className="flex-shrink-0 mt-1 text-white">
                                                                <FaStar className="text-xl" />
                                                            </div>
                                                            <p className="text-white/90 text-lg">{highlight}</p>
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
                                            src={cityData.mapEmbedUrl}
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            className="absolute inset-0"
                                        />
                                        <div className="absolute bottom-6 left-6 bg-white px-4 py-2 rounded-full shadow-lg">
                                            <span className="font-medium text-gray-800">Explore {cityData.name} on Map</span>
                                        </div>
                                    </motion.div>
                                </section>
                            </motion.div>
                        )}

                        {activeTab === 'itinerary' && (
                            <motion.div
                                key="itinerary"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 mb-12">
                                    <h3 className="text-3xl font-bold text-gray-900 mb-6">Tour Itinerary</h3>
                                    <div className="space-y-8">
                                        {cityData.tourDetails.options.map((option, index) => (
                                            <div key={index} className="bg-gray-50 p-6 rounded-lg">
                                                <h4 className="text-xl font-bold text-gray-900 mb-4">{option.name}</h4>
                                                <div className="space-y-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex-shrink-0 p-3 bg-amber-100 rounded-full text-amber-600">
                                                            <FiSun className="text-xl" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900">Morning Departure</p>
                                                            <p className="text-gray-600">Explore the ancient city with your guide</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex-shrink-0 p-3 bg-amber-100 rounded-full text-amber-600">
                                                            <GiTempleGate className="text-xl" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900">Sacred Sites</p>
                                                            <p className="text-gray-600">Visit key temples and historical landmarks</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex-shrink-0 p-3 bg-amber-100 rounded-full text-amber-600">
                                                            <FiUsers className="text-xl" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900">Cultural Insights</p>
                                                            <p className="text-gray-600">Learn about local traditions and history</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'pricing' && (
                            <motion.div
                                key="pricing"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="max-w-2xl mx-auto"
                            >
                                <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 mb-12">
                                    <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Tour Pricing</h3>

                                    <div className="space-y-6">
                                        {cityData.tourDetails.options.map((option, index) => (
                                            <div key={index} className="bg-gray-50 p-6 rounded-lg">
                                                <div className="flex justify-between items-center mb-2">
                                                    <h4 className="font-bold text-gray-900">{option.name}</h4>
                                                    <span className="text-2xl font-bold text-amber-600">{option.price}</span>
                                                </div>
                                                <p className="text-gray-600">Group rate available at {option.groupPrice} per person (min 3 people)</p>
                                            </div>
                                        ))}

                                        <div className="mt-8">
                                            <h4 className="font-bold text-gray-900 mb-4">Vehicle Options</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {cityData.tourDetails.vehicles.map((vehicle, idx) => (
                                                    <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                                        <div className="flex items-center gap-3 mb-2">
                                                            {vehicle.type === "Tuk Tuk" && <FiUsers className="text-blue-500" />}
                                                            {vehicle.type === "Car" && <FaCar className="text-blue-500" />}
                                                            {vehicle.type === "Van" && <FaCar className="text-blue-500" />}
                                                            <h5 className="font-medium">{vehicle.type}</h5>
                                                        </div>
                                                        <p className={`text-sm ${vehicle.price === "Included" ? 'text-green-600' : 'text-gray-600'}`}>
                                                            {vehicle.price}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
                                        <ul className="space-y-4">
                                            {cityData.tourDetails.includes.map((item, index) => (
                                                <li key={index} className="flex items-start gap-4">
                                                    <div className="flex-shrink-0 p-3 bg-green-50 rounded-full text-green-600">
                                                        {item.icon}
                                                    </div>
                                                    <span className="text-gray-700">{item.text}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Not Included</h3>
                                        <ul className="space-y-4">
                                            {cityData.tourDetails.excludes.map((item, index) => (
                                                <li key={index} className="flex items-start gap-4">
                                                    <div className="flex-shrink-0 p-3 bg-red-50 rounded-full text-red-600">
                                                        <FaTimes className="text-lg" />
                                                    </div>
                                                    <span className="text-gray-700">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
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
                                Ready to Explore Anuradhapura?
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                viewport={{ once: true }}
                                className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
                            >
                                Book your tour today to experience the ancient wonders of Sri Lanka's first capital.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="flex flex-col sm:flex-row justify-center gap-4"
                            >
                                <button className="px-8 py-4 bg-white text-amber-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                                    Book Now
                                </button>
                                <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors">
                                    Contact Us
                                </button>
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
                            onClick={() => navigateLightbox('prev')}
                            className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 transition-colors"
                        >
                            <FiChevronLeft className="w-10 h-10" />
                        </button>
                        <div className="max-w-6xl max-h-[90vh]">
                            <img
                                src={cityData.images[lightboxIndex]}
                                alt="Enlarged view"
                                className="max-w-full max-h-[90vh] object-contain"
                            />
                        </div>
                        <button
                            onClick={() => navigateLightbox('next')}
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

export default AnuradhapuraDayTours;