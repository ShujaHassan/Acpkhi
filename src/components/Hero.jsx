import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const Hero = () => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  // 📡 Fetch images from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/banner") // 🔁 Update this to your actual backend endpoint
      .then((res) => setSlides(res.data))
      .catch((err) => console.error("Failed to fetch hero images:", err));
  }, []);

  // 🔁 Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // 🎥 Framer Motion Variants
  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, delay: 0.2, ease: "easeOut" },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 0.9,
      y: 0,
      transition: { duration: 0.8, delay: 0.4, ease: "easeOut" },
    },
  };

  const moveDown = () => {
    const targetSection = document.getElementById("footer");
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isIPadPro1024 = window.matchMedia("(width: 1024px) and (height: 1366px)").matches;

  return (
    <section
      className={`relative w-full ${
        isIPadPro1024
          ? "h-[70vh]"
          : "h-[50vh] sm:h-[50vh] md:h-[60vh] lg:h-[95vh]"
      } text-white flex items-center justify-center overflow-hidden`}
    >
      {/* 🌄 Background Slider */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <img
            key={slide.id || index}
            src={`http://localhost:5000/uploads/banner/${slide.img}`} // ⚠️ Update this path if needed
            alt={`Hero Slide ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* 🌌 Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 pointer-events-none z-10"></div>

      {/* 📢 Text Content */}
      <motion.div
        className="relative z-20 text-center px-6 sm:px-6 lg:px-8 py-4 sm:py-6 max-w-3xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={contentVariants}
      >
        <motion.h1
          className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 tracking-tight drop-shadow-lg"
          variants={titleVariants}
        >
          Hub of Arts and Culture
        </motion.h1>
        <motion.p
          className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 opacity-90 drop-shadow"
          variants={subtitleVariants}
        >
          Committed to the promotion, education and preservation of art and culture since 1954
        </motion.p>
      </motion.div>

      {/* 🟢 Slide Indicators */}
      <div className="absolute bottom-12 sm:bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2 z-30">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-/3 rounded-full cursor-pointer ${
              index === currentSlide ? "bg-white" : "bg-red-700"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* ⬇️ Scroll Arrow */}
      <div className="absolute bottom-3 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            onClick={moveDown}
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
      </div>
    </section>
  );
};

export default Hero;
