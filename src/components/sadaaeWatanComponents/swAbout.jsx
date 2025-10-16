import { useState } from "react";
import { motion } from "framer-motion";

const SewAbout = () => {
  const [activeTab, setActiveTab] = useState("sew");

  const tabs = [
    {
      id: "sew",
      title: "About Sadaa-e-Watan",
      content: (
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-yellow-700 mb-4">
            Sadaa-e-Watan
          </h3>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
            Sadaa-e-Watan is a national/patriotic song competition brought to you by the Arts Council of Pakistan, Karachi, in collaboration with Geo. The first of its kind, this nationwide competition is open to all individuals or groups, young or old. We’ve opened the floor to voices from every corner of the country to share a song that reflects their love for Pakistan and its resilience, and resonates with the entire nation.
          </p>
        </div>
      ),
    },
    {
      id: "acp",
      title: "About ACP",
      content: (
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-yellow-700 mb-4">
            Arts Council of Pakistan
          </h3>
          <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
            Founded in 1954, the Arts Council of Pakistan, Karachi has been a cornerstone for cultural preservation, artistic growth, and collaboration among artists nationwide. ACP nurtures talent across traditional and contemporary art forms. Through initiatives like Sadaa-e-Watan a national/patriotic song competition ACP continues its mission to empower emerging artists by providing recognition, visibility, and meaningful opportunities in the national/patriotic music space.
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
    inactive: { scale: 1, backgroundColor: "#000" },
    active: {
      scale: 1.05,
      backgroundColor: "#894B00",
      transition: { duration: 0.3 },
    },
    hover: { scale: 1.1, transition: { duration: 0.2 } },
  };

  return (
    <section className="w-full py-6 sm:py-8 bg-white overflow-hidden relative" id="aboutSew">
      {/* Tabs and Content */}
      <div className="mx-4 sm:px-6 lg:px-8">
        {/* Tab Buttons */}
        <div className="flex justify-center space-x-4 sm:space-x-6 mb-8">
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
          key={activeTab}
          className="relative bg-white/90 rounded-lg shadow-xl border-t-4 border-yellow-700 max-w-full sm:max-w-3xl mx-auto"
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

export default SewAbout;