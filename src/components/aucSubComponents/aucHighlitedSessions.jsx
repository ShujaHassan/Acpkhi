import { motion } from "framer-motion";
import { useState } from "react";
import { FaBook, FaGraduationCap, FaChartLine, FaTheaterMasks, FaNewspaper, FaUsers } from "react-icons/fa";

const AucHighlightedSessions = () => {
  const sessions = [
    {
      id: 1,
      title: "Literary Insights",
      desc: "Explore the world of literature with renowned authors and critics.",
      icon: FaBook,
      size: "large"
    },
    {
      id: 2,
      title: "Future of Education",
      desc: "Discuss innovative approaches and technologies in education.",
      icon: FaGraduationCap,
      size: "large"
    },
    {
      id: 3,
      title: "Global Economics",
      desc: "Insights into global economic trends and their local impacts.",
      icon: FaChartLine,
      size: "large"
    },
    {
      id: 4,
      title: "Cultural Performances",
      desc: "Experience diverse cultural expressions through performances.",
      icon: FaTheaterMasks,
      size: "medium"
    },
    {
      id: 5,
      title: "Media & Journalism",
      desc: "Explore the evolving landscape of media and journalism.",
      icon: FaNewspaper,
      size: "medium"
    },
    {
      id: 6,
      title: "Youth Leadership",
      desc: "Empowering the next generation of leaders and change-makers.",
      icon: FaUsers,
      size: "small"
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
    }),
    hover: {
      scale: 1.03,
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 },
    },
  };

  return (
    <section className="bg-white py-12 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-red-900 to-red-900"
        >
          Highlighted Sessions
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((session, index) => (
            <motion.div
              key={session.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              variants={cardVariants}
              className={`p-6 rounded-lg shadow-md bg-white border border-gray-100 ${session.size === 'large' ? 'col-span-1' :
                  session.size === 'medium' ? 'col-span-1 md:col-span-1' :
                    'col-span-1 md:col-span-1'
                }`}
            >
              <div className="flex justify-center mb-4">
                <session.icon className="text-4xl text-red-700" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-center text-gray-800">
                {session.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base text-center">
                {session.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AucHighlightedSessions;