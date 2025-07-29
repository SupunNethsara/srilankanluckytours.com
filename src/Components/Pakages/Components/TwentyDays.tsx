import { useState } from 'react';
import { FiMapPin, FiSun, FiSunset, FiDroplet } from 'react-icons/fi';
import { FaBus, FaUmbrellaBeach, FaMountain, FaTrain, FaCar } from 'react-icons/fa';
import { GiElephant, GiTempleGate } from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from "../../Home/Fotter.tsx";

const TwentyDays = () => {
    const [expandedDay, setExpandedDay] = useState<number | null>(1);
    const [activeTab, setActiveTab] = useState<'itinerary' | 'pricing' | 'inclusions'>('itinerary');

    const tourData = {
        title: "20 Days Sri Lanka Grand Tour",
        tagline: "Wildlife • Culture • Beaches • Hill Country",
        description: "Experience the complete diversity of Sri Lanka with our comprehensive 20-day journey covering all major attractions.",
        highlights: [
            "Wilpattu National Park Safari",
            "Ancient Cities Exploration",
            "East Coast Beaches",
            "Sigiriya Rock Fortress",
            "Scenic Hill Country Train Rides",
            "Southern Coastal Exploration"
        ],
        price: {
            individual: "$850",
            group: "$780",
            note: "per person (2+ person group discount)"
        },
        includes: [
            { icon: <FiMapPin />, text: "Personal Tour Guide" },
            { icon: <FaCar />, text: "Private A/C Vehicle" },
            { icon: <FiDroplet />, text: "Water Bottles" },
            { icon: <GiElephant />, text: "Wilpattu & Minneriya Safaris" }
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
                description: "Begin your Sri Lankan adventure",
                icon: <FaBus className="text-indigo-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768413/Sri_Lanka_skyscraper__It_s_give_whole_colombo_city_lskwqa.jpg",
                activities: []
            },
            {
                day: 2,
                title: "Negombo",
                description: "Coastal town exploration",
                icon: <FaUmbrellaBeach className="text-blue-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768249/Boasting_great_surf_spots_and_sandy_beaches_dn2sdj.jpg",
                activities: [
                    { time: "Full Day", activity: "Explore Negombo's beaches and fishing village", icon: <FaUmbrellaBeach /> }
                ]
            },
            {
                day: 3,
                title: "Wilpattu Safari",
                description: "Wildlife adventure",
                icon: <GiElephant className="text-emerald-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768247/Sri_Lanka_Safari_Tours_-_Wildlife_Tours_in_Sri_f0ouuy.jpg",
                activities: [
                    { time: "Morning", activity: "Wilpattu National Park Safari", icon: <GiElephant /> },
                    { time: "Evening", activity: "Travel to Anuradhapura", icon: <FaCar /> }
                ]
            },
            {
                day: 4,
                title: "Anuradhapura",
                description: "Ancient city exploration",
                icon: <GiTempleGate className="text-amber-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753700923/0d487e2e-7511-4b4f-afe0-8ea4cf13d315_ep5pnp.jpg",
                activities: [
                    { time: "Morning", activity: "Ancient city tour", icon: <GiTempleGate /> },
                    { time: "Evening", activity: "Mihintale Temple sunset", icon: <FiSunset /> }
                ]
            },
            {
                day: 5,
                title: "Trincomalee",
                description: "Beach relaxation",
                icon: <FaUmbrellaBeach className="text-blue-400" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753772166/beautiful-young-couple-posing-sea-beach-love-tenderness_ilphxd.jpg",
                activities: [
                    { time: "Full Day", activity: "Travel to Trincomalee & beach time", icon: <FaUmbrellaBeach /> }
                ]
            },
            {
                day: 6,
                title: "Trincomalee",
                description: "Marine activities",
                icon: <FiDroplet className="text-blue-300" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753689336/Beautiful_evening_in_Polhena_Beach_sri_lanka__nup3wg.jpg",
                activities: [
                    { time: "Full Day", activity: "Snorkeling & beach relaxation", icon: <FiDroplet /> }
                ]
            },
            {
                day: 7,
                title: "Sigiriya",
                description: "Rock fortress",
                icon: <FaMountain className="text-red-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753688989/Lonely_Planet_on_Instagram__The_morning_sun_vhgps0.jpg",
                activities: [
                    { time: "Full Day", activity: "Travel to Sigiriya & local exploration", icon: <FaCar /> }
                ]
            },
            {
                day: 8,
                title: "Sigiriya",
                description: "Cultural immersion",
                icon: <GiTempleGate className="text-purple-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156174/sigiriya_a2uwi8.jpg",
                activities: [
                    { time: "Morning", activity: "Climb Sigiriya Rock", icon: <FaMountain /> },
                    { time: "Afternoon", activity: "Dambulla Cave Temple", icon: <GiTempleGate /> },
                    { time: "Evening", activity: "Minneriya Elephant Safari", icon: <GiElephant /> }
                ]
            },
            {
                day: 9,
                title: "Kandy",
                description: "Cultural capital",
                icon: <GiTempleGate className="text-amber-600" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156136/temple_pjrq7e.jpg",
                activities: [
                    { time: "Full Day", activity: "Temple of the Tooth & cultural shows", icon: <GiTempleGate /> }
                ]
            },
            {
                day: 10,
                title: "Train to Nuwara Eliya",
                description: "Scenic journey",
                icon: <FaTrain className="text-blue-600" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753770803/0fdb695b-9f5f-4ce0-a8a6-0fbfd97ed5b3_q3tu62.jpg",
                activities: [
                    { time: "Full Day", activity: "Kandy to Nanu Oya train ride", icon: <FaTrain /> }
                ]
            },
            {
                day: 11,
                title: "Train to Ella",
                description: "Most scenic train ride",
                icon: <FaTrain className="text-green-600" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753160597/Nine_Arch_Bridge_-_Ella_Sri_Lanka_sytllv.jpg",
                activities: [
                    { time: "Full Day", activity: "Nanu Oya to Ella train ride", icon: <FaTrain /> }
                ]
            },
            {
                day: 12,
                title: "Ella",
                description: "Hill country beauty",
                icon: <FaMountain className="text-green-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753160598/Best_18_Things_to_do_in_Ella_Sri_Lanka_-_FootSteps_lk_cpvk7r.jpg",
                activities: [
                    { time: "Full Day", activity: "Explore Ella's viewpoints", icon: <FaMountain /> }
                ]
            },
            {
                day: 13,
                title: "Ella",
                description: "Waterfalls & hikes",
                icon: <FiDroplet className="text-blue-400" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768250/7355fb6a-4af9-43e0-9620-e49c961a6cbd_vkukdv.jpg",
                activities: [
                    { time: "Full Day", activity: "Ravana Falls & Little Adam's Peak", icon: <FiDroplet /> }
                ]
            },
            {
                day: 14,
                title: "Hiriketiya",
                description: "Surf & beach",
                icon: <FaUmbrellaBeach className="text-amber-400" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753768250/Hiriketiya_Sri_Lanka_with_Kim_Voogsgeerd_j5vxhh.jpg",
                activities: [
                    { time: "Full Day", activity: "Beach day at Hiriketiya", icon: <FiSun /> }
                ]
            },
            {
                day: 15,
                title: "Mirissa",
                description: "Whale watching",
                icon: <FiDroplet className="text-blue-300" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156192/farhath-firous-vo0mwCg5FJc-unsplash_rsusxe.jpg",
                activities: [
                    { time: "Morning", activity: "Whale watching tour", icon: <FiDroplet /> },
                    { time: "Afternoon", activity: "Beach relaxation", icon: <FaUmbrellaBeach /> }
                ]
            },
            {
                day: 16,
                title: "Weligama",
                description: "Surf town",
                icon: <FaUmbrellaBeach className="text-amber-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753781290/Catch_the_perfect_wave_on_Sri_Lanka_s_world-class_sliwxg.jpg",
                activities: [
                    { time: "Full Day", activity: "Surfing & beach activities", icon: <FaUmbrellaBeach /> }
                ]
            },
            {
                day: 17,
                title: "Weligama",
                description: "Coastal exploration",
                icon: <FaUmbrellaBeach className="text-amber-400" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753781277/5b6c164e-7083-4728-a199-b34591da9c63_lphvkh.jpg",
                activities: [
                    { time: "Full Day", activity: "Explore nearby beaches", icon: <FaUmbrellaBeach /> }
                ]
            },
            {
                day: 18,
                title: "Galle",
                description: "Dutch fort exploration",
                icon: <GiTempleGate className="text-gray-600" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753160704/Gallefort_swtvae.jpg",
                activities: [
                    { time: "Full Day", activity: "Galle Fort walking tour", icon: <GiTempleGate /> }
                ]
            },
            {
                day: 19,
                title: "Galle",
                description: "Final explorations",
                icon: <GiTempleGate className="text-gray-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753158056/9635317_klnpge.jpg",
                activities: [
                    { time: "Full Day", activity: "Free time to explore Galle", icon: <FiMapPin /> }
                ]
            },
            {
                day: 20,
                title: "Departure",
                description: "Farewell to Sri Lanka",
                icon: <FaBus className="text-gray-500" />,
                image: "https://res.cloudinary.com/dd1wrgirm/image/upload/v1753163870/5_Aktivit%C3%A4ten_in_Trincomalee_c7tbcv.jpg",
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />
                <img
                    src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753689336/Beautiful_evening_in_Polhena_Beach_sri_lanka__nup3wg.jpg"
                    alt="Sri Lanka tour banner"
                    className="w-full h-full object-cover object-center"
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
                            The ultimate Sri Lankan experience covering all highlights from ancient cities to pristine beaches, with ample time to immerse yourself in each location.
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
                                {index === 0 && <GiElephant className="text-xl" />}
                                {index === 1 && <GiTempleGate className="text-xl" />}
                                {index === 2 && <FaUmbrellaBeach className="text-xl" />}
                                {index === 3 && <FaMountain className="text-xl" />}
                                {index === 4 && <FaTrain className="text-xl" />}
                                {index === 5 && <FiDroplet className="text-xl" />}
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
                        Ready for Your Sri Lankan Adventure?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
                    >
                        Book now to secure your spot on this comprehensive 20-day journey through Sri Lanka's most spectacular sights.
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

export default TwentyDays;