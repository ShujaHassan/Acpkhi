import React from "react";
import { motion } from "framer-motion";
import SectionWithSlider from "../../reusableComponents/ReusableCarouselOfAboutUs";
import img1 from "../../assets/auc-assets/auc-hero5.jpg";
import img2 from "../../assets/auc-assets/4.jpg";
import img3 from "../../assets/auc-assets/2.jpg";

const AboutAuc = () => {
  // Animation variants (same as WCF)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.1, 0.8, 0.2, 1]
      }
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative py-8 sm:py-10 lg:py-12 bg-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-red-500 blur-3xl"></div>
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
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">
            About Aalmi Urdu Conference
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Celebrating 17 years of Urdu language, literature, and cultural heritage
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
            title="Our Literary Journey"
            description="The Aalmi Urdu Conference, has become the premier platform for Urdu enthusiasts worldwide. exploring its rich heritage of literature, music, dance, theatre, and art through the lens of Urdu."
            images={[
              { src: img1, alt: "AUC Panel" },
              { src: img2, alt: "AUC Audience" },
              { src: img3, alt: "AUC Performance" },
            ]}
            className="sm:p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-xl"
            imageClassName="object-cover w-full h-64 sm:h-80 lg:h-96 rounded-lg shadow-md"
            titleClassName="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800 text-center"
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
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800 mb-4"
              variants={itemVariants}
            >
              Our Vision
            </motion.h2>
            <motion.div
              className="relative"
              variants={itemVariants}
            >
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-6xl text-red-400 opacity-20">
                "
              </div>
              <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-gray-700 italic">
                To preserve and promote Urdu as a living language that connects millions across borders.
              </p>
              <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-6xl text-red-400 opacity-20">
                "
              </div>
            </motion.div>
            <motion.p
              className="mt-8 text-lg text-gray-600"
              variants={itemVariants}
            >
              Our vision is to promote Urdu so our literary contributions to the language can be recognized globally. Our sessions and discussions are designed to highlight the importance of Urdu, our national language. Remembering the forgotten gems of the language and literature and facilitating the existing literary experts are some of the highlights of the conference.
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
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800 mb-4"
              variants={itemVariants}
            >
              Our Mission
            </motion.h2>
            <motion.p className="mt-8 text-lg text-gray-600"
              variants={itemVariants}>
              The conference aims to retain the greatness of our languages, their glory, and knowledge of our culture. Celebrating our identity as a collective force that embraces inclusiveness and diversity, Aalmi Urdu Conference is a promotional ground for Urdu as well as the regional languages of Pakistan. The interactive sessions and discussions are aimed to highlight the glory and history that our language holds.
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutAuc;