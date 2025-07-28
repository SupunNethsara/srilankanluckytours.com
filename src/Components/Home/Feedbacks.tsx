import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar } from "react-icons/fa";

function Feedbacks() {
    const [activeFeedback, setActiveFeedback] = useState(0);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: false, amount: 0.3 });
    const controls = useAnimation();

    const testimonials = [
        {
            id: 1,
            name: "Enrica F",
            role: "Wildlife Enthusiast",
            rating: 5,
            comment: "I had an incredible experience with Sri Lankan Lucky Tours! Lucky is an exceptional guide—friendly, knowledgeable, and made our safari unforgettable.",
            avatar: "EF",
            color: "bg-amber-500"
        },
        {
            id: 2,
            name: "Christiaan van Leeuwen",
            role: "Cultural Enthusiast",
            rating: 5,
            comment: "Love to Lucky! Great guy and very dedicated tour guide. He really made our cultural tour through Kandy an unforgettable experience.",
            avatar: "CvL",
            color: "bg-amber-500"
        },
        {
            id: 3,
            name: "Simon",
            role: "Marine Biologist",
            rating: 4,
            comment: "The best guide we could have wished for! Very kind and helpful. The whale watching tour was spectacular and well-organized.",
            avatar: "S",
            color: "bg-amber-500"
        },
        {
            id: 4,
            name: "David Kim",
            role: "Adventure Seeker",
            rating: 5,
            comment: "Best tour guide ever! We requested a short tour as we had limited time. Saw all the highlights and got lots of info. Perfect 👌🏻",
            avatar: "DK",
            color: "bg-amber-500"
        },
        {
            id: 5,
            name: "Anno Droste",
            role: "Cultural Traveler",
            rating: 5,
            comment: "We had a great time with Lucky. He is a very warm hearted caring person who will attend to all your needs. Excellent tour of the UNESCO site.",
            avatar: "AD",
            color: "bg-amber-500"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveFeedback((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    const handlePrev = () => {
        setActiveFeedback((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const handleNext = () => {
        setActiveFeedback((prev) => (prev + 1) % testimonials.length);
    };

    return (
        <motion.section
            ref={sectionRef}
            initial="hidden"
            animate={controls}
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
                }
            }}
            className="w-full py-20 md:py-28 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden"
        >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -left-20 -top-20 w-64 h-64 bg-[#e68217]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float-slow"></div>
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-[#e68217]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float-medium"></div>
                <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float-fast"></div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: -20 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: { delay: 0.2, duration: 0.6 }
                        }
                    }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-sm font-medium text-amber-600 bg-amber-100 px-3 py-1 rounded-full mb-4">
                        TESTIMONIALS
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Travelers <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">Love Us</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Don't just take our word—see what explorers say about their journeys
                    </p>
                </motion.div>

                <div className="relative max-w-6xl mx-auto">
                    <div className="relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeFeedback}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                                className="relative"
                            >
                                <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-r ${testimonials[activeFeedback].color}/20 to-transparent blur opacity-75`}></div>
                                <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden">
                                    <div className="p-10 md:p-10">
                                        <div className="flex flex-col md:flex-row gap-10">
                                            <div className="md:w-1/3 flex flex-col items-center">
                                                <div className={`w-20 h-20 rounded-full ${testimonials[activeFeedback].color} flex items-center justify-center text-white text-4xl font-bold mb-6 shadow-lg`}>
                                                    {testimonials[activeFeedback].avatar}
                                                </div>
                                                <div className="text-center">
                                                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                                                        {testimonials[activeFeedback].name}
                                                    </h3>
                                                    <p className="text-gray-500 mb-4">
                                                        {testimonials[activeFeedback].role}
                                                    </p>
                                                    <div className="flex justify-center gap-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar
                                                                key={i}
                                                                className={`text-lg ${i < testimonials[activeFeedback].rating ? 'text-amber-400' : 'text-gray-300'}`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="md:w-2/3 flex flex-col justify-center">
                                                <FaQuoteLeft className="text-3xl text-amber-400 mb-6 opacity-30" />
                                                <blockquote className="text-xl md:text-xl font-medium text-gray-800 mb-8 leading-relaxed">
                                                    "{testimonials[activeFeedback].comment}"
                                                </blockquote>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <div className="absolute -bottom-15 left-1/2 transform -translate-x-1/2 flex gap-2">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveFeedback(idx)}
                                    className={`w-4 h-4 rounded-full transition-all duration-300 ${idx === activeFeedback ? 'bg-amber-500 scale-125' : 'bg-gray-300 hover:bg-amber-300'}`}
                                    aria-label={`View testimonial ${idx + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={handlePrev}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-20 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-amber-50 hover:scale-110 transition-all group"
                            aria-label="Previous testimonial"
                        >
                            <svg className="w-6 h-6 text-gray-500 group-hover:text-amber-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-20 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-amber-50 hover:scale-110 transition-all group"
                            aria-label="Next testimonial"
                        >
                            <svg className="w-6 h-6 text-gray-500 group-hover:text-amber-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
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
        </motion.section>
    );
}

export default Feedbacks;