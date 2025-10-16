import { useState } from "react";
import { motion } from "framer-motion";

import presImg from '/src/assets/governing-body-new/ahmed-shah.png';

const AafAbout = () => {
  const [activeTab, setActiveTab] = useState("aaf");

  const tabs = [
    {
      id: "aaf",
      title: "About AAF",
      content: (
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-orange-700 mb-4">
            Arts Alumni Festival
          </h3>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
            The Arts Council of Pakistan, Karachi, proudly presents the Alumni Festival, a spectacular celebration hosted by the School of Visual & Performing Arts. Held every year, this festival transforms the Arts Council Karachi into a vibrant hub of creativity, bringing together past students and art enthusiasts for an unforgettable experience.

            Since its inception in 2024, the Alumni Festival has become a cherished tradition, celebrating the artistic legacy of our alumni while fostering new connections and inspiration. Each edition offers a dynamic showcase of talent, featuring performances, exhibitions, and collaborative projects that highlight the enduring impact of our artistic community.
          </p>
        </div>
      ),
    },

    {
      id: "president",
      title: "President's Message",
      content: (
        <div className="p-12 sm:p-">
          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Large Quotation Mark */}
            <span className="absolute top-0 left-0 text-7xl text-red-700 opacity-20">
              ❝
            </span>

            {/* Image Section */}
            <img
              src={presImg}
              alt="Ahmed Shah (HI, SI)"
              className="w-36 h-36 md:w-52 md:h-52 rounded-full object-cover shadow-lg"
            />

            {/* Quote Section */}
            <div className="text-center md:text-left flex flex-col items-center md:items-start">
              <p className="text-lg md:text-xl text-gray-800 leading-relaxed italic mb-4">
                &quot;The Arts Alumni Festival is a landmark celebration of the Arts Council of Pakistan, Karachi&apos;s commitment to Alumni diplomacy.&quot;
              </p>

              {/* Divider */}
              <div className="w-24 h-1 bg-red-700 mb-3" />

              <p className="text-lg font-bold text-gray-800">
                -Mohammad Ahmed Shah (HI, SI)
              </p>
              <p className="text-sm text-gray-600">
                President, Arts Council of Pakistan, Karachi
              </p>
            </div>

            {/* Large Closing Quotation Mark */}
            <span className="absolute bottom-0 right-0 text-7xl text-red-700 opacity-20">
              ❞
            </span>
          </div>
        </div>
      ),
    },

    {
      id: "acp",
      title: "About ACP",
      content: (
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-orange-700 mb-4">
            Arts Council of Pakistan
          </h3>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
            The Arts Council of Pakistan, Karachi, is a leading cultural institution dedicated to promoting art, literature, and cultural heritage across Pakistan. Established in 1954, it has been a beacon for artists and intellectuals, hosting events like the Pakistan Theatre Festival to foster creativity and cultural exchange.
          </p>
        </div>
      ),
    },
  ];

  // Framer Motion Variants
  const panelVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
    exit: {
      x: "-100%",
      opacity: 0,
      transition: { duration: 0.5, ease: "easeIn" },
    },
  };

  const buttonVariants = {
    inactive: { scale: 1, backgroundColor: "#CC4927" },
    active: {
      scale: 1.05,
      backgroundColor: "#000",
      transition: { duration: 0.3 },
    },
    hover: { scale: 1.1, transition: { duration: 0.2 } },
  };

  return (
    <section className="w-full py-6 sm:py-8 bg-white overflow-hidden relative" id="aboutAaf">
      {/* Tabs and Content */}
      <div className="mx-4 px-4 sm:px-6 lg:px-8">
        {/* Tab Buttons */}
        <div className="flex flex-col sm:flex-row justify-center mb-8 gap-4 sm:gap-6">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              className="px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold text-white shadow-md"
              variants={buttonVariants}
              initial="inactive"
              animate={activeTab === tab.id ? "active" : "inactive"}
              whileHover="hover"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.title}
            </motion.button>
          ))}
        </div>

        {/* Scroll Panel */}
        <motion.div
          key={activeTab} // Ensures animation retriggers on tab change
          className="relative bg-white/90 rounded-lg shadow-xl border-t-4 border-orange-700 max-w-full sm:max-w-3xl mx-auto"
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {tabs.find((tab) => tab.id === activeTab)?.content}
        </motion.div>
      </div>
    </section>
  );
};

export default AafAbout;