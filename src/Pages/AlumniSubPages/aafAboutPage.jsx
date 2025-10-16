import React from "react";
import { motion } from "framer-motion";
import SectionWithSlider from "../../reusableComponents/ReusableCarouselOfAboutUs";
import img1 from "../../assets/ArtsAlumniAssets/power-of-voice-theatre-workshop/6.jpg";
import img2 from "../../assets/ArtsAlumniAssets/music-performance-gumaan/6.jpg";
import img3 from "../../assets/ArtsAlumniAssets/textile-and-communication-panel-discussion/6.jpg";

const AboutAaf = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.1, 0.8, 0.2, 1],
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative py-8 sm:py-10 lg:py-12 bg-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-orange-500 blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 rounded-full bg-yellow-500 blur-3xl"></div>
      </div>

      <motion.div
        className="container mx-auto px-6 sm:px-6 lg:px-8 relative z-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header */}
        <motion.div
          className="text-center"
          variants={itemVariants}
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-800">
            About Arts Alumni Festival
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Celebrating the legacy and future of Karachi's artistic community
          </p>
        </motion.div>

        {/* History Section */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="my-6"
        >
          <SectionWithSlider
            title="Our Alumni Journey"
            description="The Arts Council of Pakistan, Karachi, proudly presents the Alumni Festival 2025, a spectacular three-day celebration hosted by the School of Visual & Performing Arts. From 23rd to 25th May 2025, the festival will transform the Arts Council Karachi into a vibrant hub of creativity, bringing together past students and art enthusiasts for an unforgettable experience."
            images={[
              { src: img1, alt: "AAF Performance" },
              { src: img2, alt: "AAF Audience" },
              { src: img3, alt: "AAF Stage" },
            ]}
            className="sm:p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-xl"
            imageClassName="object-cover w-full h-64 sm:h-80 lg:h-96 rounded-lg shadow-md"
            titleClassName="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-800 text-center"
            descriptionClassName="text-lg sm:text-xl md:text-xl lg:max-w-4xl leading-relaxed mx-auto text-center text-gray-700"
          />
        </motion.div>

        {/* Vision Section */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="my-12 p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-800 mb-4"
              variants={itemVariants}
            >
              Our Vision
            </motion.h2>
            <motion.div
              className="relative"
              variants={itemVariants}
            >
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-6xl text-orange-400 opacity-20">
                "
              </div>
              <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-gray-700 italic">
                To create an enduring bridge between generations of artists, fostering continuous creative growth.
              </p>
              <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-6xl text-orange-400 opacity-20">
                "
              </div>
            </motion.div>
            <motion.p
              className="mt-8 text-lg text-gray-600"
              variants={itemVariants}
            >
              Arts Alumni Festival aims to strengthen the artistic community by connecting alumni with current students and the public.
            </motion.p>
          </div>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-800 mb-4"
              variants={itemVariants}
            >
              Our Mission
            </motion.h2>
            <motion.ul
              className="space-y-6 text-left max-w-2xl mx-auto"
              variants={containerVariants}
            >
              {[
                "Reunite alumni from all graduating classes",
                "Showcase the evolution of artistic education",
                "Provide networking opportunities for artists",
                "Highlight alumni achievements in the arts",
                "Inspire current students through alumni success",
                "Celebrate Karachi's vibrant arts community"
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start text-lg text-gray-700"
                  variants={itemVariants}
                >
                  <svg className="w-6 h-6 text-orange-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutAaf;