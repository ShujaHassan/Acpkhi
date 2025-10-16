import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";

import PlfSukkur2Poster2025 from '/src/assets/plf-assets/sukkur-chapter2.jpg';


import PlfQuettaGallery from '../quetta/plfQuettaGallery'
import PlfGalleryOne from '../sukkur1/plfGalleryOne'
import PlfLahoreGallery from '../lahore/plfLahoreGallery'
import PlfGalleryMuzaffarAbad from '../muzaffarAbad/plfMuzaffarAbadGallery'


const festivals = [
  {
    year: "2025",
    title: "Pakistan Literature Festival - Sukkur 2",
    image: PlfSukkur2Poster2025,
    description: "Returning with amplified enthusiasm, PLF Sukkur Chapter 2 celebrated the soul of Sindh with literary brilliance and cultural depth. The event highlighted Sindhi writers, storytellers, and youth voices while fostering national literary unity.",
    highlights: [
      "Grand opening ceremony with 500 performers",
      "Cultural pavilions from 30+ nations",
      "International food festival",
      "Nightly fireworks displays"
    ],
    stats: [
      // value: "450+", label: "Artists"
      {},
      {},
      {}
    ]
  },
  // Add more festivals when available
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const titleVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const posterHoverVariants = {
  hover: {
    y: -10,
    scale: 1.02,
    boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.3)",
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

const imageHoverVariants = {
  hover: {
    scale: 1.01,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

function PlfGalleryTwo() {
  const [selectedFestival, setSelectedFestival] = useState(festivals[0]);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Festival Details Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-20"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <motion.div
              className="lg:w-1/2 p-4 sm:p-6 lg:p-8"
              whileHover="hover"
              initial="rest"
            >
              <motion.div
                variants={posterHoverVariants}
                className="overflow-hidden rounded-xl shadow-md"
              >
                <motion.img
                  src={selectedFestival.image}
                  alt={selectedFestival.title}
                  className="w-full h-auto object-cover"
                  variants={imageHoverVariants}
                />
              </motion.div>

              {/* Responsive Stats Grid */}
              <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-4">
                {selectedFestival.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                    className="bg-gradient-to-br from-[#B90602]/10 to-[#E37A1E]/10 p-2 sm:p-3 md:p-4 rounded-lg text-center"
                  >
                    <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#008236]">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Content Section */}
            <div className="lg:w-1/2 p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-[#B90602]/5 to-[#E37A1E]/5">
              <div className="h-full flex flex-col">
                <div>
                  <span className="inline-block px-2 py-1 text-xs sm:text-sm font-semibold text-[#008236] bg-[#B90602]/10 rounded-full mb-3 sm:mb-4">
                    {selectedFestival.year}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                    {selectedFestival.title}
                  </h2>
                  <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                    {selectedFestival.description}
                  </p>
                </div>

                <Link to="#">
                  <motion.div
                    className="flex flex-col sm:flex-row gap-3 sm:gap-4"
                    variants={titleVariants}
                    transition={{ delay: 0.4 }}
                  >
                    <button className="flex-1 bg-[#04a748] hover:bg-[#008236] text-white font-medium py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors duration-300 transform hover:scale-[1.02] cursor-pointer text-sm sm:text-base">
                      View Full Program
                    </button>
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <PlfQuettaGallery />
      <PlfGalleryMuzaffarAbad />
      <PlfGalleryOne />
      <PlfLahoreGallery />
    </div>
  );
}

export default PlfGalleryTwo;