import { useState } from 'react';
import { FaClock, FaMoneyBillWave, FaCar, FaWater, FaUtensils } from 'react-icons/fa';
import { GiElephant } from 'react-icons/gi';
import { motion } from 'framer-motion';
import Footer from "../../Home/Fotter.tsx";

const Wilpattu = () => {
    const [activeTab, setActiveTab] = useState<'morning' | 'evening' | 'fullday'>('morning');

    const safariData = {
        title: "Wilpattu National Park Safari",
        tagline: "Sri Lanka's Leopard Paradise",
        description: "Explore Sri Lanka's largest national park, home to the highest density of leopards in the world.",
        parkInfo: {
            size: "131,693 hectares",
            leopards: 355,
            hours: "8:00AM – 6:00PM",
            bestSeen: ["Leopards", "Sloth Bears", "Elephants", "Spotted Deer", "Crocodiles"]
        },
        safariOptions: {
            morning: {
                title: "Morning Safari",
                departure: "6:00AM",
                duration: "4-5 hours",
                price: "$50 - $70 per person",
                includes: [
                    { icon: <FaCar />, text: "Private Jeep" },
                    { icon: <FaMoneyBillWave />, text: "Park tickets" },
                    { icon: <FaWater />, text: "Water bottles" },
                    { icon: <FaUtensils />, text: "Breakfast" }
                ],
                description: "Experience the park at its most active time when animals are out hunting and feeding."
            },
            evening: {
                title: "Evening Safari",
                departure: "1:00PM",
                duration: "4-5 hours",
                price: "$50 - $70 per person",
                includes: [
                    { icon: <FaCar />, text: "Private Jeep" },
                    { icon: <FaMoneyBillWave />, text: "Park tickets" },
                    { icon: <FaWater />, text: "Water bottles" },
                    { icon: <FaUtensils />, text: "Snacks" }
                ],
                description: "Catch the golden light and animals preparing for the night."
            },
            fullday: {
                title: "Full Day Safari",
                departure: "6:00AM",
                duration: "10-12 hours",
                price: "$120 per person",
                includes: [
                    { icon: <FaCar />, text: "Private Jeep" },
                    { icon: <FaMoneyBillWave />, text: "Park tickets" },
                    { icon: <FaWater />, text: "Water bottles" },
                    { icon: <FaUtensils />, text: "Breakfast & Lunch" },
                    { icon: <GiElephant/>, text: "Best leopard spotting chance" }
                ],
                description: "Maximize your wildlife viewing with a full day exploring different zones of the park."
            }
        }
    };

    return (
        <div className="bg-gray-50">
            <div className="relative h-screen max-h-[80vh] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />
                <img
                    src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156124/Safari_onx5zz.jpg"
                    alt="Wilpattu National Park"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-0 left-0 right-0 z-20 pb-16 px-8 text-center">
                    <motion.h1
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold text-white mb-3"
                    >
                        {safariData.title}
                    </motion.h1>
                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl text-white/90 mb-6"
                    >
                        {safariData.tagline}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-white/80 text-md max-w-3xl mx-auto leading-relaxed"
                    >
                        <p>{safariData.description}</p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="mb-16"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Safari Options</h2>

                            <div className="flex flex-wrap gap-2 mb-8">
                                <button
                                    onClick={() => setActiveTab('morning')}
                                    className={`px-6 py-3 rounded-full transition-colors ${activeTab === 'morning' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    Morning Safari
                                </button>
                                <button
                                    onClick={() => setActiveTab('evening')}
                                    className={`px-6 py-3 rounded-full transition-colors ${activeTab === 'evening' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    Evening Safari
                                </button>
                                <button
                                    onClick={() => setActiveTab('fullday')}
                                    className={`px-6 py-3 rounded-full transition-colors ${activeTab === 'fullday' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    Full Day Safari
                                </button>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    {safariData.safariOptions[activeTab].title}
                                </h3>
                                <div className="flex flex-wrap gap-4 mb-6">
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <FaClock className="text-amber-500" />
                                        <span><strong>Departure:</strong> {safariData.safariOptions[activeTab].departure}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <FaClock className="text-amber-500" />
                                        <span><strong>Duration:</strong> {safariData.safariOptions[activeTab].duration}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <FaMoneyBillWave className="text-amber-500" />
                                        <span><strong>Price:</strong> {safariData.safariOptions[activeTab].price}</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 mb-6">
                                    {safariData.safariOptions[activeTab].description}
                                </p>
                                <h4 className="font-bold text-gray-900 mb-4">Includes:</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {safariData.safariOptions[activeTab].includes.map((item, index) => (
                                        <div key={index} className="flex items-center gap-3 bg-amber-50 p-3 rounded-lg">
                                            <div className="p-2 bg-amber-100 rounded-full text-amber-600">
                                                {item.icon}
                                            </div>
                                            <span className="text-gray-700">{item.text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 sticky top-8"
                        >
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Park Information</h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-2">Park Size</h4>
                                    <p className="text-gray-600">{safariData.parkInfo.size}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-2">Leopard Population</h4>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <GiElephant className="text-amber-500" />
                                        <span>{safariData.parkInfo.leopards} leopards</span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-2">Opening Hours</h4>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <FaClock className="text-amber-500" />
                                        <span>{safariData.parkInfo.hours}</span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-2">Best Seen Wildlife</h4>
                                    <ul className="grid grid-cols-2 gap-2">
                                        {safariData.parkInfo.bestSeen.map((animal, index) => (
                                            <li key={index} className="flex items-center gap-2 text-gray-600">
                                                {animal === "Leopards" && <GiElephant className="text-amber-500" />}
                                                {animal === "Elephants" && <GiElephant className="text-amber-500" />}
                                                <span>{animal}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto flex justify-center">
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 py-20 rounded-3xl mb-10 w-full max-w-7xl mx-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-white mb-6"
                    >
                        Ready for Your Wildlife Adventure?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
                    >
                        Book your Wilpattu safari now for an unforgettable encounter with Sri Lanka's magnificent wildlife.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="flex flex-col sm:flex-row justify-center gap-4"
                    >
                        <button className="px-8 py-4 bg-white text-amber-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                            Book Safari
                        </button>
                        <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors">
                            Contact Us
                        </button>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Wilpattu;