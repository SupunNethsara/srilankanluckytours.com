import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, type Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {Link} from "react-router-dom" ;

function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const autoPlayRef = useRef<number | null>(null);
  const controls = useAnimation();
  const { ref: scrollRef, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  const slides = [
    {
      title: "Cultural Heritage",
      description:
        "Sri Lanka's 2,500-year history includes ancient cities, rock fortresses, and sacred temples. Explore the UNESCO World Heritage sites like Sigiriya Rock Fortress, the Temple of the Tooth in Kandy, and the cave temples of Dambulla.",
      cardImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753688989/Lonely_Planet_on_Instagram__The_morning_sun_vhgps0.jpg')]",
      bgImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156174/sigiriya_a2uwi8.jpg')]",
      buttonText: "Explore Heritage",
    },
    {
      title: "Wild Life of Sri Lanka",
      description:
        "Sri Lanka is a biodiversity hotspot with 26 national parks. Spot leopards in Yala, elephants in Minneriya, and blue whales off Mirissa. Don't miss the UNESCO-listed Sinharaja Rainforest, home to 95% of the country's endemic birds.",
      cardImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753689110/ecb7064b-a870-4b8e-b3e6-a0e6d7dceeb7_enrqpd.jpg')]",
      bgImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753689614/Sri_lankan_elephant_nj8wm9.jpg')]",
      buttonText: "Explore Wildlife",
    },
    {
      title: "Sri Lankan Beaches",
      description:
        "With 1,600 km of coastline, Sri Lanka offers pristine beaches for every taste. Surf in Arugam Bay, relax in Unawatuna, or explore the coral reefs in Hikkaduwa. The west coast has calm waters from November to April, while the east coast shines May to September.",
      cardImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753688988/4c6f73ed-1ff8-46a0-b8ce-b2e902307d29_swnhsj.jpg')]",
      bgImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753689336/Beautiful_evening_in_Polhena_Beach_sri_lanka__nup3wg.jpg')]",
      buttonText: "Discover Beaches",
    },

    {
      title: "Sacred Sri Lanka",
      description:
        "Discover the spiritual heart of Sri Lanka through its ancient temples, vibrant festivals, and rich cultural traditions. From the sacred Temple of the Tooth in Kandy to the awe-inspiring Dambulla Cave Temple, experience the island's deep Buddhist heritage and colorful religious ceremonies.",
      cardImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753688988/344daedd-00c8-464d-ba95-05a6568c42f1_gd5dc2.jpg')]",
      bgImage:
        "bg-[url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156272/Worship_rmqq13.jpg')]",
      buttonText: "Explore Spirituality",
    },
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      }, 7000);
    } else if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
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

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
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

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };
  return (
    <>
      <div
        ref={scrollRef}
        className={`relative h-[100svh] ${slides[activeSlide].bgImage} bg-cover bg-center transition-all duration-1000 ease-in-out bg-fixed`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="md:absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.7)_50%)]"></div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="md:relative h-full container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between pt-16 md:pt-0 "
        >
          <div className="w-full md:w-1/2 z-10 p-4 md:p-8 lg:p-12 space-y-4 md:space-y-8 text-white">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={textVariants}
              key={`text-${activeSlide}`}
              className="space-y-2 md:space-y-4"
            >
              <motion.h2
                variants={textVariants}
                className="text-lg md:text-xl lg:text-2xl font-light tracking-widest uppercase"
              >
                Discover
              </motion.h2>
              <motion.h1
                variants={textVariants}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r to-white from-[#ff8400]"
              >
                {slides[activeSlide].title}
              </motion.h1>
              <motion.div
                variants={textVariants}
                className="flex items-center space-x-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 md:h-6 md:w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-medium">
                  Sri Lanka
                </h3>
              </motion.div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-lg sm:text-lg md:text-xl font-light opacity-90 max-w-lg leading-relaxed"
            >
              {slides[activeSlide].description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row mt-8 gap-3 sm:gap-4"
            >
              <Link to="pakages">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 sm:px-7 md:px-8 py-3 md:py-4 bg-[#e68217] hover:bg-[#d9730d] text-white text-sm sm:text-base font-semibold rounded-full transition-all duration-300 shadow-lg flex items-center justify-center gap-2`}
                >
                  <span>{slides[activeSlide].buttonText}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 md:h-5 md:w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </motion.button>
              </Link>

              <motion.a
                href="https://youtu.be/KCn5Gc38oO4?si=2e_i5SQ89dH5bZP3"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-7 md:px-8 py-3 md:py-4 border border-[#e68217] hover:border-[#d9730d] text-[#e68217] hover:text-[#d9730d] text-sm sm:text-base font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 md:h-5 md:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Watch Video</span>
              </motion.a>

            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex md:hidden justify-center space-x-2 pt-4"
            >
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${activeSlide === index ? "bg-white w-6" : "bg-white/50"}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </motion.div>
          </div>

          <div className="w-full md:w-1/2 z-10 p-4 sm:p-6 md:p-8 lg:p-12 mt-4 md:mt-0">
            <motion.div
              initial="hidden"
              animate={controls}
              variants={containerVariants}
              className="hidden sm:grid grid-cols-2 gap-2 sm:gap-3 md:gap-4"
            >
              {slides.map((slide, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  onClick={() => goToSlide(index)}
                  className={`h-32 sm:h-40 md:h-48 lg:h-56 rounded-lg md:rounded-xl overflow-hidden cursor-pointer transform transition-all duration-500 ${
                    activeSlide === index
                      ? "ring-2 ring-white scale-105 shadow-xl"
                      : "opacity-90 hover:opacity-100 hover:scale-102"
                  } ${slide.cardImage} bg-cover bg-center shadow-lg relative`}
                >
                  <div className="absolute inset-0 bg-black/30 hover:bg-black/20 transition-all"></div>
                  <div className="relative w-full h-full flex items-end p-2 sm:p-3 md:p-4 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                    <h3 className="text-white font-medium text-sm sm:text-base md:text-lg">
                      {slide.title}
                    </h3>
                  </div>
                  {activeSlide === index && (
                    <div className="absolute top-2 right-2 w-2 h-2 md:w-3 md:h-3 rounded-full bg-white animate-pulse"></div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="hidden md:flex justify-between items-center mt-8 px-4"
            >
              <div className="flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${activeSlide === index ? "bg-white w-6" : "bg-white/50"}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    goToSlide((activeSlide - 1 + slides.length) % slides.length)
                  }
                  className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                  aria-label="Previous slide"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                  aria-label={
                    isAutoPlaying ? "Pause auto-play" : "Play auto-play"
                  }
                >
                  {isAutoPlaying ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => goToSlide((activeSlide + 1) % slides.length)}
                  className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                  aria-label="Next slide"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default HomeHero;
