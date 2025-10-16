import React from "react";
import { motion } from "framer-motion";
import SectionWithSlider from "../../reusableComponents/ReusableCarouselOfAboutUs";
import img1 from "../../assets/pyf-assets/1.jpg";
import img2 from "../../assets/pyf-assets/2.jpg";
import img3 from "../../assets/pyf-assets/3.jpg";

function PyfAbout() {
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
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-green-500 blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 rounded-full bg-green-800 blur-3xl"></div>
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
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
            About Pakistan Youth Festival
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering the youth through arts and cultural expression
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
            title="Our Youth Empowerment Journey"
            description="We believe that the youth are the foundation of our beloved nation. Arts Council of Pakistan Karachi is doing everything to provide prospects to youth of the nation. However, they often lack opportunities to give back to society and struggle to participate in decision-making within their communities. This young generation not only represents the future of Pakistan but is also one of the main factors when it comes to our society's transformation and progress. This festival seeks to change that narrative by engaging the youth in productive activities that develop positive attributes such as cooperation, harmony, respect, and fair play."
            images={[
              { src: img1, alt: "PYF Performance" },
              { src: img2, alt: "PYF Audience" },
              { src: img3, alt: "PYF Stage" },
            ]}
            className="sm:p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-xl"
            imageClassName="object-cover w-full h-64 sm:h-80 lg:h-96 rounded-lg shadow-md"
            titleClassName="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800 text-center"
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
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800 mb-4"
              variants={itemVariants}
            >
              Our Vision
            </motion.h2>
            <motion.div
              className="relative"
              variants={itemVariants}
            >
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-6xl text-green-400 opacity-20">
                "
              </div>
              <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-gray-700 italic">
                To create a Pakistan where youth are empowered through arts to become leaders of positive change.
              </p>
              <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-6xl text-green-400 opacity-20">
                "
              </div>
            </motion.div>
            <motion.p
              className="mt-8 text-lg text-gray-600"
              variants={itemVariants}
            >
              ACP firmly believes in the transformative power of art and culture. Through PYF, we aim to harness this power to transcend borders.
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
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800 mb-4"
              variants={itemVariants}
            >
              Our Mission
            </motion.h2>
            <motion.ul
              className="space-y-6 text-left max-w-2xl mx-auto"
              variants={containerVariants}
            >
              {[
                "Provide platforms for youth artistic expression",
                "Develop positive attributes like cooperation and harmony",
                "Engage youth in community decision-making",
                "Showcase Pakistan's young talent on global stages",
                "Foster cultural exchange through youth initiatives",
                "Promote art as a tool for social transformation"
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start text-lg text-gray-700"
                  variants={itemVariants}
                >
                  <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
}

export default PyfAbout;