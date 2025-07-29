import { useState } from 'react';
import { FiMapPin, FiSun, FiDroplet } from 'react-icons/fi';
import { FaBus, FaUmbrellaBeach, FaMountain, FaTrain, FaCar } from 'react-icons/fa';
import { GiElephant, GiTempleGate, GiCookingPot } from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from "../../Home/Fotter.tsx";

const EightDayTour = () => {
    const [expandedDay, setExpandedDay] = useState<number | null>(1);
    const [activeTab, setActiveTab] = useState<'itinerary' | 'pricing' | 'inclusions'>('itinerary');

    const tourData = {
        title: "8 Days Sri Lanka Cultural Tour",
        tagline: "Heritage • Nature • Scenic Trains • Beaches",
        description: "A compact yet comprehensive journey through Sri Lanka's cultural highlights and natural wonders.",
        highlights: [
            "Ancient Cities Exploration",
            "Sigiriya Rock Fortress",
            "Kandy Cultural Show",
            "Scenic Train to Ella",
            "Southern Coastal Beauty",
            "Minneriya Elephant Safari"
        ],
        price: {
            individual: "$480",
            group: "$320",
            note: "per person (2+ person group discount)"
        },
        includes: [
            { icon: <FiMapPin />, text: "Personal Tour Guide" },
            { icon: <FaCar />, text: "Private A/C Vehicle" },
            { icon: <FiDroplet />, text: "Water Bottles" },
            { icon: <GiElephant />, text: "Minneriya Elephant Safari" }
        ],
        excludes: [
            "Tourist Entrance Tickets",
            "Train Tickets",
            "Personal Expenses",
            "Accommodation"
        ],
        days: [
            {
                day: 1,
                title: "Colombo Arrival",
                description: "Begin your Sri Lankan cultural journey",
                icon: <FaBus className="text-indigo-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768413/Sri_Lanka_skyscraper__It_s_give_whole_colombo_city_lskwqa.jpg",
                activities: []
            },
            {
                day: 2,
                title: "Anuradhapura",
                description: "Ancient city and optional safari",
                icon: <GiTempleGate className="text-amber-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753700923/02f5048e-7a98-491a-9aba-4a91b4659132_hlncbo.jpg",
                activities: [
                    { time: "Morning", activity: "Travel to Anuradhapura", icon: <FaCar /> },
                    { time: "Afternoon", activity: "Optional Wilpattu Safari", icon: <GiElephant /> },
                    { time: "Evening", activity: "Ancient city exploration", icon: <GiTempleGate /> }
                ]
            },
            {
                day: 3,
                title: "Sigiriya",
                description: "The iconic rock fortress",
                icon: <FaMountain className="text-red-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768252/Sigiriya_is_an_ancient_rock_fortress_in_Sri_Lanka_pyv22o.jpg",
                activities: [
                    { time: "Morning", activity: "Climb Sigiriya Rock", icon: <FaMountain /> },
                    { time: "Afternoon", activity: "Dambulla Cave Temple", icon: <GiTempleGate /> },
                    { time: "Evening", activity: "Village tour", icon: <FiMapPin /> }
                ]
            },
            {
                day: 4,
                title: "Kandy",
                description: "Cultural capital of Sri Lanka",
                icon: <GiTempleGate className="text-purple-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768253/Our_10_day_trip_exploring_the_beautiful_Sri_Lanka_b6kcku.jpg",
                activities: [
                    { time: "Morning", activity: "Temple of the Tooth", icon: <GiTempleGate /> },
                    { time: "Afternoon", activity: "Royal Botanical Gardens", icon: <FiSun /> },
                    { time: "Evening", activity: "Cultural dance show", icon: <GiCookingPot /> }
                ]
            },
            {
                day: 5,
                title: "Train to Ella",
                description: "Most scenic train ride in the world",
                icon: <FaTrain className="text-blue-600" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753770803/0fdb695b-9f5f-4ce0-a8a6-0fbfd97ed5b3_q3tu62.jpg",
                activities: [
                    { time: "Full Day", activity: "Kandy to Ella train journey", icon: <FaTrain /> }
                ]
            },
            {
                day: 6,
                title: "Ella",
                description: "Hill country beauty",
                icon: <FaMountain className="text-green-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768250/7355fb6a-4af9-43e0-9620-e49c961a6cbd_vkukdv.jpg",
                activities: [
                    { time: "Morning", activity: "Little Adam's Peak hike", icon: <FaMountain /> },
                    { time: "Afternoon", activity: "Nine Arches Bridge", icon: <FaTrain /> },
                    { time: "Evening", activity: "Ravana Falls visit", icon: <FiDroplet /> }
                ]
            },
            {
                day: 7,
                title: "Galle & Coast",
                description: "Dutch fort and beaches",
                icon: <FaUmbrellaBeach className="text-blue-400" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753688988/Sunset_Beach_Unawatuna_Sri_Lanka_ai2pb9.jpg",
                activities: [
                    { time: "Morning", activity: "Travel to Galle", icon: <FaCar /> },
                    { time: "Afternoon", activity: "Galle Fort exploration", icon: <GiTempleGate /> },
                    { time: "Evening", activity: "Beach relaxation", icon: <FaUmbrellaBeach /> }
                ]
            },
            {
                day: 8,
                title: "Departure",
                description: "Farewell to Sri Lanka",
                icon: <FaBus className="text-gray-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753688988/4c6f73ed-1ff8-46a0-b8ce-b2e902307d29_swnhsj.jpg",
                activities: []
            }
        ]
    };

    const toggleDay = (day: number) => {
        setExpandedDay(expandedDay === day ? null : day);
    };

    return (
        <div className="bg-gray-50">
            <div className="relative h-screen max-h-[80vh] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10 " />
                <img
                    src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753167513/Urlaub_in_S%C3%BCdtirol__8_Highlights_Tipps_f%C3%BCr_einen_Urlaub_in_der_Region_rund_um_Meran_und_Vinschgau_in_S%C3%BCdtirol_-_OurTravelWanderlust_h00abd.jpg"
                    alt="Sri Lanka tour banner"
                    className="w-full h-full object-cover object-center "
                />
                <div className="absolute bottom-0 left-0 right-0 z-20 pb-16 px-8 text-center">
                    <motion.h1
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold text-white mb-3"
                    >
                        {tourData.title}
                    </motion.h1>
                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl text-white/90 mb-6"
                    >
                        {tourData.tagline}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-white/80 text-md max-w-3xl mx-auto leading-relaxed space-y-2"
                    >
                        <p>
                            Experience the essence of Sri Lanka's culture and nature in this perfectly paced 8-day tour covering ancient cities, hill country, and coastal gems.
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
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Journey Highlights</h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">{tourData.description}</p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
                    {tourData.highlights.map((highlight, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center"
                        >
                            <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                                {index === 0 && <GiTempleGate className="text-xl" />}
                                {index === 1 && <FaMountain className="text-xl" />}
                                {index === 2 && <GiCookingPot className="text-xl" />}
                                {index === 3 && <FaTrain className="text-xl" />}
                                {index === 4 && <FaUmbrellaBeach className="text-xl" />}
                                {index === 5 && <GiElephant className="text-xl" />}
                            </div>
                            <h3 className="font-medium text-gray-900">{highlight}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="bg-white py-12 border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-center mb-12">
                        <div className="inline-flex bg-gray-100 rounded-full p-1">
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
                            <button
                                onClick={() => setActiveTab('inclusions')}
                                className={`px-6 py-2 rounded-full transition-colors ${activeTab === 'inclusions' ? 'bg-amber-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
                            >
                                Inclusions
                            </button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'itinerary' && (
                            <motion.div
                                key="itinerary"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {tourData.days.map((day) => (
                                        <motion.div
                                            key={day.day}
                                            whileHover={{ y: -5 }}
                                            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-gray-100"
                                        >
                                            <div className="relative h-48">
                                                <img
                                                    src={day.image}
                                                    alt={`Day ${day.day}`}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute bottom-4 left-4 bg-amber-500 text-white font-bold rounded-full h-10 w-10 flex items-center justify-center">
                                                    {day.day}
                                                </div>
                                            </div>
                                            <div className="p-6">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="p-2 bg-amber-100 rounded-full text-amber-600">
                                                        {day.icon}
                                                    </div>
                                                    <h3 className="text-xl font-bold text-gray-900">{day.title}</h3>
                                                </div>
                                                <p className="text-gray-600 mb-4">{day.description}</p>
                                                <button
                                                    onClick={() => toggleDay(day.day)}
                                                    className="text-amber-600 font-medium flex items-center gap-2"
                                                >
                                                    View Details
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className={`h-4 w-4 transition-transform ${expandedDay === day.day ? 'rotate-180' : ''}`}
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>

                                                {expandedDay === day.day && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                        className="mt-4 pt-4 border-t border-gray-100"
                                                    >
                                                        {day.activities.length > 0 ? (
                                                            <ul className="space-y-3">
                                                                {day.activities.map((activity, index) => (
                                                                    <li key={index} className="flex items-start gap-3">
                                                                        <div className="flex-shrink-0 p-2 bg-amber-50 rounded-full text-amber-600">
                                                                            {activity.icon}
                                                                        </div>
                                                                        <div>
                                                                            <span className="text-xs font-medium text-gray-500">{activity.time}</span>
                                                                            <p className="text-gray-800">{activity.activity}</p>
                                                                        </div>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        ) : (
                                                            <p className="text-gray-500 italic">Free time to relax</p>
                                                        )}
                                                    </motion.div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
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
                                <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
                                    <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Tour Pricing</h3>

                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-6 rounded-lg">
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="font-bold text-gray-900">Individual Traveler</h4>
                                                <span className="text-3xl font-bold text-amber-600">{tourData.price.individual}</span>
                                            </div>
                                            <p className="text-gray-600">For 1 person traveling</p>
                                        </div>

                                        <div className="bg-amber-50 p-6 rounded-lg border border-amber-100">
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="font-bold text-gray-900">Group Discount</h4>
                                                <span className="text-3xl font-bold text-amber-600">{tourData.price.group}</span>
                                            </div>
                                            <p className="text-gray-600">{tourData.price.note}</p>
                                        </div>

                                        <div className="mt-8">
                                            <h4 className="font-bold text-gray-900 mb-4">Vehicle Options</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="bg-white p-4 rounded-lg border border-gray-200">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <FaCar className="text-blue-500" />
                                                        <h5 className="font-medium">Car (1-3 persons)</h5>
                                                    </div>
                                                    <p className="text-sm text-gray-600">Included in tour price</p>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border border-gray-200">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <FaCar className="text-blue-500" />
                                                        <h5 className="font-medium">Minivan (4-6 persons)</h5>
                                                    </div>
                                                    <p className="text-sm text-gray-600">Additional charge may apply</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'inclusions' && (
                            <motion.div
                                key="inclusions"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="max-w-4xl mx-auto"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
                                        <ul className="space-y-4">
                                            {tourData.includes.map((item, index) => (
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
                                            {tourData.excludes.map((item, index) => (
                                                <li key={index} className="flex items-start gap-4">
                                                    <div className="flex-shrink-0 p-3 bg-red-50 rounded-full text-red-600">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                                        </svg>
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
                </div>
            </div>

            <div className="max-w-7xl mx-auto flex justify-center">
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 py-20 rounded-3xl mb-10 w-full max-w-7xl mx-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        id="book-now"
                        className="text-3xl md:text-4xl font-bold text-white mb-6"
                    >
                        Ready for Your Cultural Journey?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
                    >
                        Book now to secure your spot on this immersive 8-day cultural tour through Sri Lanka's heritage sites and natural wonders.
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

            <Footer />
        </div>
    );
};

export default EightDayTour;