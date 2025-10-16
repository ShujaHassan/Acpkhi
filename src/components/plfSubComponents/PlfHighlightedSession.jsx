import { motion } from "framer-motion";
import { FaBook, FaGraduationCap, FaChartLine, FaTheaterMasks, FaNewspaper, FaUsers, FaFemale, FaPenFancy, FaMusic, FaUtensils, FaLaugh, FaGuitar } from "react-icons/fa";

const PlfHighlightedSession = () => {
  const sessions = [
    {
      id: 1,
      title: "Literary Insights",
      desc: "Discussions on modern literature with renowned authors.",
      icon: FaBook,
      size: "large"
    },
    {
      id: 2,
      title: "Future of Education",
      desc: "Exploring innovative trends in global education.",
      icon: FaGraduationCap,
      size: "large"
    },
    {
      id: 3,
      title: "Global Economics",
      desc: "Analyzing economic trends with industry experts.",
      icon: FaChartLine,
      size: "medium"
    },
    {
      id: 4,
      title: "Cultural Performances",
      desc: "Experience traditional dances and theatrical acts.",
      icon: FaTheaterMasks,
      size: "medium"
    },
    {
      id: 5,
      title: "Media & Journalism",
      desc: "Insights into the evolving world of media.",
      icon: FaNewspaper,
      size: "small"
    },
    {
      id: 6,
      title: "Youth Leadership",
      desc: "Empowering the next generation of change-makers.",
      icon: FaUsers,
      size: "small"
    },
    {
      id: 7,
      title: "Women in Leadership",
      desc: "Celebrating achievements and discussing challenges.",
      icon: FaFemale,
      size: "small"
    },
    {
      id: 8,
      title: "Poetic Expressions",
      desc: "An evening of poetry with celebrated poets.",
      icon: FaPenFancy,
      size: "small"
    },
    {
      id: 9,
      title: "Performing Arts Showcase",
      desc: "Live performances by local and international artists.",
      icon: FaMusic,
      size: "medium"
    },
    {
      id: 10,
      title: "Global Cuisine Festival",
      desc: "Taste culinary delights from around the world.",
      icon: FaUtensils,
      size: "medium"
    },
    {
      id: 11,
      title: "Humor & Satire Night",
      desc: "A night of laughter with comedians and satirists.",
      icon: FaLaugh,
      size: "small"
    },
    {
      id: 12,
      title: "Musical Harmony",
      desc: "Enjoy live music from diverse genres.",
      icon: FaGuitar,
      size: "large"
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
          className="text-2xl md:text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-700"
        >
          Highlighted Sessions
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sessions.map((session, index) => (
            <motion.div
              key={session.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              variants={cardVariants}
              className={`p-6 rounded-lg shadow-md bg-white border border-gray-100`}
            >
              <div className="flex justify-center mb-4">
                <session.icon className="text-4xl text-green-700" />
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

export default PlfHighlightedSession;