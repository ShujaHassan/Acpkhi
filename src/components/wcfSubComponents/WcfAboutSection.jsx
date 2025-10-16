import { useState } from "react";
import { motion } from "framer-motion";
import PropTypes from 'prop-types';

// President Image
import presImg from '/src/assets/governing-body-new/ahmed-shah.png';

// Animation Variants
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
  inactive: { scale: 1, backgroundColor: "#353131" },
  active: {
    scale: 1.05,
    backgroundColor: "#B90602",
    transition: { duration: 0.3 },
  },
  hover: { scale: 1.1, transition: { duration: 0.2 } },
};

function WcfAboutSection() {
  const [activeTab, setActiveTab] = useState("festival");

  const tabs = [
    {
      id: "festival",
      title: "About WCF",
      content: (
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-red-700 mb-4">
            World Culture Festival
          </h3>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
            The World Culture Festival is a vibrant celebration of global creativity, bringing together artists, creators, and producers from around the world to share their cultures and co-create art. Featuring performances in music, theatre, dance, and visual arts, the festival is a dynamic platform for artistic exchange and cultural dialogue.
          </p>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base mt-4">
            With a focus on unity and cultural celebration, the festival introduces a diverse mix of national and international talent each year—offering them a space to perform, exchange ideas, and connect with fellow artists and audiences alike.
          </p>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto mt-5">
            {[
              { value: "40+", label: "Countries" },
              { value: "450+", label: "Artists" },
              { value: "100+", label: "Performances" },
              { value: "5", label: "Art Forms" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors duration-200 mx-auto w-full"
              >
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 text-center">{stat.value}</p>
                <p className="text-sm sm:text-base text-gray-600 text-center">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "president",
      title: "President's Message",
      content: (
        <div className="p-6 sm:p-8">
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
                &quot;The World Culture Festival is a landmark celebration of the Arts Council of Pakistan, Karachi&apos;s commitment to cultural diplomacy. We look forward to welcoming you to experience the richness of global cultures—in the heart of Pakistan&quot;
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
          <h3 className="text-2xl sm:text-3xl font-bold text-red-700 mb-4">
            Arts Council of Pakistan
          </h3>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
            The Arts Council of Pakistan, Karachi, has been a beacon of cultural promotion and preservation since 1954, championing the arts both locally and globally. With the World Culture Festival - Karachi, we are taking our mission to the next level, hosting Pakistan&apos;s largest international cultural event.
          </p>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base mt-4">
            This grand festival embodies our commitment to bridging cultural divides and enhancing Pakistan&apos;s cultural diplomacy on the world stage.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section className="w-full py-6 sm:py-8 bg-white overflow-hidden relative" id="aboutWcf">
      {/* Tabs and Content */}
      <div className="mx-4 sm:px-6 lg:px-8">
        {/* Tab Buttons */}
        <div className="flex flex-col sm:flex-row justify-center mb-8 gap-4 sm:gap-6">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              className="px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold text-white shadow-md "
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
          key={activeTab}
          className="relative bg-white/90 rounded-lg shadow-xl border-t-4 border-red-700 max-w-full sm:max-w-3xl mx-auto"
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
}

export default WcfAboutSection;