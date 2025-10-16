// src/components/aafSubComponents/DelegatesCard.js
import { useState } from 'react';
import { FiX, FiInstagram, FiTwitter, FiGlobe, FiLinkedin, FiAward } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const AucDelegatesCard = ({ delegate }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Social icon mapping with better visual treatment
  const socialIcons = {
    instagram: <FiInstagram className="w-5 h-5" />,
    twitter: <FiTwitter className="w-5 h-5" />,
    website: <FiGlobe className="w-5 h-5" />,
    linkedin: <FiLinkedin className="w-5 h-5" />,
    awards: <FiAward className="w-5 h-5" />
  };

  return (
    <>
      {/* Card in Grid View */}
      <motion.div
        className="relative group cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onClick={() => setIsExpanded(true)}
      >
        <div className="relative h-96 overflow-hidden rounded-2xl shadow-lg border-2 border-white/10 bg-gradient-to-br from-red-900 to-red-800">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={delegate.image}
              alt={delegate.name}
              className="w-full object-cover opacity-90 group-hover:opacity-70 transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          </div>

          <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/10 transform group-hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-white font-serif mb-1">{delegate.name}</h3>
            <p className="text-red-300 font-medium">{delegate.role}</p>
          </div>
        </div>
      </motion.div>

      {/* Expanded Modal View */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              onClick={() => setIsExpanded(false)}
            />

            <motion.div
              className="relative max-w-6xl w-full max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 pattern-wavy pattern-red-200 pattern-opacity-20 pattern-size-16" />
              </div>

              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-6 right-6 z-10 text-gray-500 hover:text-red-700 transition-colors p-2 rounded-full hover:bg-gray-100 shadow-md bg-white"
              >
                <FiX className="w-6 h-6" />
              </button>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-0">
                {/* Image section */}
                <div className="lg:col-span-5 relative h-96 lg:h-[500px]">
                  <div className="absolute inset-0 overflow-hidden rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none">
                    <img
                      src={delegate.image}
                      alt={delegate.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Content section */}
                <div className="lg:col-span-7 p-8 lg:p-12 bg-white/90 backdrop-blur-sm rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none h-auto min-h-[500px]">
                  <div className="mb-8 hidden lg:block">
                    <h2 className="text-4xl font-bold font-serif text-red-900 mb-2">{delegate.name}</h2>
                    <div className="flex items-center">
                      <p className="text-red-700 font-medium">{delegate.role}</p>
                    </div>
                  </div>

                  <div className="prose prose-lg max-w-none text-gray-700 mb-8">
                    {delegate.bio.split('\n').map((paragraph, i) => (
                      <p key={i} className="mb-4 leading-relaxed">{paragraph}</p>
                    ))}
                  </div>

                  {/* {delegate.socialLinks && (
                    <div className="flex gap-3 mb-8">
                      {delegate.socialLinks.map((link, index) => (
                        <motion.a
                          key={index}
                          href={link.url}
                          // target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-red-600 transition-all text-gray-600 hover:text-white shadow-sm hover:shadow-md"
                          title={link.type}
                          whileHover={{ y: -3 }}
                        >
                          {socialIcons[link.type]}
                        </motion.a>
                      ))}
                    </div>
                  )}

                  {delegate.additionalDetails && (
                    <div className="mt-8 pt-8 border-t border-gray-200">
                      <h3 className="text-xl font-semibold text-red-900 mb-6 flex items-center">
                        <FiAward className="mr-2 text-red-600" />
                        Professional Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {delegate.additionalDetails.map((detail, i) => (
                          <div key={i} className="bg-red-50/70 hover:bg-red-100/50 transition-colors p-4 rounded-lg border border-red-200/50">
                            <h4 className="text-sm font-medium text-red-600 uppercase tracking-wider">{detail.label}</h4>
                            <p className="text-lg font-serif text-red-800 mt-1">{detail.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )} */}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AucDelegatesCard;