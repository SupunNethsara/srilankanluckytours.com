import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView, AnimatePresence } from 'framer-motion';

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
        },
        {
            id: 2,
            name: "Christiaan van Leeuwen",
            role: "Cultural Enthusiast",
            rating: 5,
            comment: "Love to Lucky! Great guy and very dedicated tour guide. He really made our cultural tour through Kandy an unforgettable experience.",
        },
        {
            id: 3,
            name: "Simon",
            role: "Marine Biologist",
            rating: 4,
            comment: "The best guide we could have wished for! Very kind and helpful. The whale watching tour was spectacular and well-organized.",
        },
        {
            id: 4,
            name: "David Kim",
            role: "Adventure Seeker",
            rating: 5,
            comment: "Best tour guide ever! We requested a short tour as we had limited time. Saw all the highlights and got lots of info. Perfect 👌🏻",
        },
        {
            id: 5,
            name: "Anno Droste",
            role: "Cultural Traveler",
            rating: 5,
            comment: "We had a great time with Lucky. He is a very warm hearted caring person who will attend to all your needs. Excellent tour of the UNESCO site.",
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
            className="w-full py-16 md:py-20 bg-gradient-to-br from-blue-50 to-amber-50 relative overflow-hidden"
        >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -left-20 -top-20 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div className="absolute -right-20 -bottom-20 w-64 h-64  rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            </div>

            <div className="container mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
                <motion.div
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { delay: 0.2 }
                        }
                    }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                        Traveler Experiences
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                        Don't just take our word—see what explorers say about their journeys
                    </p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto">
                    <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="p-8 md:p-10">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeFeedback}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    transition={{ duration: 0.4, ease: "easeInOut" }}
                                    className="flex flex-col items-center text-center"
                                >
                                    <div className="flex items-center gap-1 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className={`w-5 h-5 ${i < testimonials[activeFeedback].rating ? 'text-amber-400' : 'text-gray-200'}`}
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>

                                    <blockquote className="text-lg md:text-xl font-medium text-gray-800 mb-6 leading-relaxed max-w-2xl">
                                        "{testimonials[activeFeedback].comment}"
                                    </blockquote>

                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center text-white font-bold text-lg mb-2">
                                            {testimonials[activeFeedback].name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                {testimonials[activeFeedback].name}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {testimonials[activeFeedback].role}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="absolute bottom-4 right-4 flex gap-2">
                            <button
                                onClick={handlePrev}
                                className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
                                aria-label="Previous testimonial"
                            >
                                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={handleNext}
                                className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
                                aria-label="Next testimonial"
                            >
                                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex justify-center pb-6 pt-2 gap-2">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveFeedback(idx)}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === activeFeedback ? 'bg-blue-600 scale-125' : 'bg-gray-300'}`}
                                    aria-label={`View testimonial ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.section>
    );
}

export default Feedbacks;