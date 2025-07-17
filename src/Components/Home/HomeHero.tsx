import { useState, useEffect, useRef } from 'react';

function HomeHero() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);
    const autoPlayRef = useRef<number | null>(null);

    const slides = [
        {
            title: "Wild Life of Sri Lanka",
            description: "Sri Lanka is a biodiversity hotspot with 26 national parks. Spot leopards in Yala, elephants in Minneriya, and blue whales off Mirissa. Don't miss the UNESCO-listed Sinharaja Rainforest, home to 95% of the country's endemic birds.",
            cardImage: "bg-[url('elephant.jpg')]",
            bgImage: "bg-[url('greenature.jpg')]",
            buttonText: "Explore Wildlife",
            accentColor: "text-emerald-100",

        },
        {
            title: "Sri Lankan Beaches",
            description: "With 1,600 km of coastline, Sri Lanka offers pristine beaches for every taste. Surf in Arugam Bay, relax in Unawatuna, or explore the coral reefs in Hikkaduwa. The west coast has calm waters from November to April, while the east coast shines May to September.",
            cardImage: "bg-[url('Island.jpg')]",
            bgImage: "bg-[url('beach.jpg')]",
            buttonText: "Discover Beaches",
            accentColor: "text-sky-100",

        },
        {
            title: "Cultural Heritage",
            description: "Sri Lanka's 2,500-year history includes ancient cities, rock fortresses, and sacred temples. Explore the UNESCO World Heritage sites like Sigiriya Rock Fortress, the Temple of the Tooth in Kandy, and the cave temples of Dambulla.",
            cardImage: "bg-[url('sigiriyacard.jpg')]",
            bgImage: "bg-[url('sigiriya.jpg')]",
            buttonText: "Explore Heritage",
            accentColor: "text-amber-100",

        },
        {
            title: "Sri Lankan Cuisine",
            description: "Experience the vibrant flavors of Sri Lankan cuisine - from fiery curries to hoppers and kottu roti. The island's spices have attracted traders for centuries, creating a unique fusion of flavors. Don't miss tea tasting in Nuwara Eliya, the heart of Ceylon tea country.",
            cardImage: "bg-[url('buddha.jpg')]",
            bgImage: "bg-[url('1356.jpg')]",
            buttonText: "Taste Sri Lanka",
            accentColor: "text-red-100",

        }
    ];

    useEffect(() => {
        if (isAutoPlaying) {
            autoPlayRef.current = setInterval(() => {
                setActiveSlide(prev => (prev + 1) % slides.length);
            }, 7000);
        } else {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        }
        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [isAutoPlaying, slides.length]);

    const goToSlide = (index: number) => {
        setActiveSlide(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 15000);
    };

    const handleTouchStart = (e: any) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e: any) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        if (distance > 50) {
            goToSlide((activeSlide + 1) % slides.length);
        } else if (distance < -50) {
            goToSlide((activeSlide - 1 + slides.length) % slides.length);
        }
        setTouchStart(null);
        setTouchEnd(null);
    };

    return (
        <div
            className={`relative h-[100svh]  ${slides[activeSlide].bgImage} bg-cover bg-center transition-all duration-1000 ease-in-out`}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <div className="absolute inset-0 bg-black/60"></div>

            <div className="absolute inset-0 z-0 opacity-20 md:opacity-30 bg-gradient-to-b from-black/10 to-black/30"></div>

            <div className="md:relative h-full container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between pt-16 md:pt-0">
                <div className="w-full md:w-1/2 z-10 p-4 md:p-8 lg:p-12 space-y-4 md:space-y-8 text-white">
                    <div className="space-y-2 md:space-y-4">
                        <h2 className="text-lg md:text-xl lg:text-2xl font-light tracking-widest uppercase">
                            Discover
                        </h2>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-amber-200">
                            {slides[activeSlide].title}
                        </h1>
                        <div className="flex items-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-medium">
                                Sri Lanka
                            </h3>
                        </div>
                    </div>

                    <p className="text-lg sm:text-lg md:text-xl opacity-90 max-w-lg leading-relaxed">
                        {slides[activeSlide].description}
                    </p>
                    <div className="flex flex-col sm:flex-row mt-8 gap-3 sm:space-x-4">
                        <button className={`px-5 sm:px-6 md:px-8 py-3 md:py-4 bg-white hover:bg-opacity-90 text-gray-900 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2`}>
                            <span>{slides[activeSlide].buttonText}</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                        <button className="px-5 sm:px-6 md:px-6 py-3 md:py-4 border border-white/50 hover:border-white text-white text-sm sm:text-base font-medium rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Watch Video</span>
                        </button>
                    </div>

                    <div className="flex md:hidden justify-center space-x-2 pt-4">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition-all ${activeSlide === index ? 'bg-white w-6' : 'bg-white/50'}`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="w-full md:w-1/2 z-10 p-4 sm:p-6 md:p-8 lg:p-12 mt-4 md:mt-0">
                    <div className="hidden sm:grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`h-32 sm:h-40 md:h-48 lg:h-56 rounded-lg md:rounded-xl overflow-hidden cursor-pointer transform transition-all duration-500 ${
                                    activeSlide === index
                                        ? 'ring-2 ring-white scale-105 shadow-xl'
                                        : 'opacity-90 hover:opacity-100 hover:scale-102'
                                } ${slide.cardImage} bg-cover bg-center shadow-lg relative`}
                            >
                                <div className="absolute inset-0 bg-black/30 hover:bg-black/20 transition-all"></div>
                                <div className="relative w-full h-full flex items-end p-2 sm:p-3 md:p-4 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                                    <h3 className="text-white font-medium text-sm sm:text-base md:text-lg">{slide.title}</h3>
                                </div>
                                {activeSlide === index && (
                                    <div className="absolute top-2 right-2 w-2 h-2 md:w-3 md:h-3 rounded-full bg-white animate-pulse"></div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="hidden md:flex justify-between items-center mt-8 px-4">
                        <div className="flex space-x-2">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-3 h-3 rounded-full transition-all ${activeSlide === index ? 'bg-white w-6' : 'bg-white/50'}`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                        <div className="flex space-x-4">
                            <button
                                onClick={() => goToSlide((activeSlide - 1 + slides.length) % slides.length)}
                                className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors hover:scale-110"
                                aria-label="Previous slide"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                                className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors hover:scale-110"
                                aria-label={isAutoPlaying ? "Pause auto-play" : "Play auto-play"}
                            >
                                {isAutoPlaying ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                )}
                            </button>
                            <button
                                onClick={() => goToSlide((activeSlide + 1) % slides.length)}
                                className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors hover:scale-110"
                                aria-label="Next slide"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomeHero;
