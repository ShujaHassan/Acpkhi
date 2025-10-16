import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import sewHeroImg1 from "/src/assets/Upcoming-events-img/sadaa e watan.png";
// import sewHeroImg2 from "/src/assets/sadaa-e-watan-assets/hero-2.jpg";
// import sewHeroImg3 from "/src/assets/sadaa-e-watan-assets/hero-3.jpg";
// import sewHeroImg4 from "/src/assets/sadaa-e-watan-assets/hero-4.jpg";

const SewHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [sewHeroImg1];

  // Auto-slider logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Framer Motion Variants
  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  // const titleVariants = {
  //   hidden: { opacity: 0, x: -50 },
  //   visible: {
  //     opacity: 1,
  //     x: 0,
  //     transition: { duration: 0.8, delay: 0.2, ease: "easeOut" },
  //   },
  // };

  // const subtitleVariants = {
  //   hidden: { opacity: 0, y: 30 },
  //   visible: {
  //     opacity: 0.9,
  //     y: 0,
  //     transition: { duration: 0.8, delay: 0.4, ease: "easeOut" },
  //   },
  // };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, delay: 0.6, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
  };

  const scrollDown = () => {
    const targetSection = document.getElementById("note");
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isIPadPro1024 = window.matchMedia("(width: 1024px) and (height: 1366px)").matches;

  return (
    <section className={`relative w-full ${isIPadPro1024 ? "h-[70vh]" : "h-[60vh] sm:h-[50vh] md:h-[60vh] lg:h-[95vh]"} text-white flex items-center justify-center overflow-hidden`}>
      {/* Background Slider */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide}
            alt={`Hero Slide ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}
      </div>

      {/* Linear Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/20 pointer-events-none z-10"></div>

      {/* Main Content */}
      <motion.div
        className="relative z-20 text-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6 max-w-3xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={contentVariants}
      >
        {/* <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight drop-shadow-lg"
          variants={titleVariants}
        >
          Sadaa e Watan
        </motion.h1> */}
        {/* <motion.p
          className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 opacity-90 drop-shadow"
          variants={subtitleVariants}
        >
          Celebrating the spirit of patriotism through music, poetry, and cultural performances.
        </motion.p> */}
        <Link>
          <motion.button
            className="inline-flex items-center px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-medium rounded-md text-black bg-white hover:bg-white transition duration-150 ease-in-out cursor-pointer mt-8 shadow-lg"
            onClick={scrollDown}

            initial={{
              opacity: 0,
              y: 20,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              boxShadow: "0 0 0 0 rgba(255, 255, 255, 0.7)"
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 10px 5px rgba(0, 0, 0, 0.4)"
            }}
            whileTap={{
              scale: 0.98,
              boxShadow: "0 0 5px 2px rgba(0, 0, 0, 0.4)"
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 15,
              duration: 0.5
            }}
            aria-label="Register Here"
          >
            <motion.span
              animate={{
                x: [0, 0, 0],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 2,
                ease: "easeInOut"
              }}
            >
              Register Now
            </motion.span>
            <motion.div
              animate={{
                x: [0, 5, 0],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 2,
                ease: "easeInOut",
                delay: 0.2
              }}
            >
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.div>
          </motion.button>
        </Link>
      </motion.div>

      {/* Slide Indicators */}
      {/* <div className="absolute bottom-10 sm:bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2 z-30">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full cursor-pointer ${index === currentSlide ? "bg-white" : "bg-yellow-700"
              }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div> */}

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-2 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            onClick={scrollDown}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div> */}
    </section>
  );
};

export default SewHero;