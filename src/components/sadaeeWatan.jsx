import { useState } from 'react';
import SadaeeWatanPoster from '/src/assets/Upcoming-events-img/sadaa e watan.png';

const SadaeeWatan = () => {
  const config = {
    imageUrl: SadaeeWatanPoster,
    altText: 'Sada-e-Watan poster',
    buttonText: 'Register Now',
    formUrl: '/festival/sadaaeWatan/',
    colors: {
      primary: 'bg-gradient-to-r from-red-600 to-red-800',
      hover: 'bg-gradient-to-r from-black/70 to-black/50',
      focus: 'ring-2 ring-yellow-400 ring-offset-2'
    }
  };

  return (
    <div className="flex flex-col items-center px-4 sm:px-8 sm:py-10 lg:px-10">
      {/* Modern Poster Card */}
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl mb-6 sm:mb-8">
        {/* Poster Image - Full display */}
        <img
          src={config.imageUrl}
          alt={config.altText}
          className="w-full h-auto object-cover"
          loading="eager"
        />
      </div>

      {/* Professional Button with Link */}
      <div className="w-full max-w-5xl text-center">
        <a
          href={config.formUrl}
          // target="_blank"
          rel="noopener noreferrer"
          className={`inline-block ${config.colors.primary} hover:${config.colors.hover} text-white font-semibold rounded-full shadow-lg px-8 py-3 sm:px-10 sm:py-4 text-base sm:text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:${config.colors.focus}`}
        >
          <div className="flex items-center justify-center space-x-2">
            <span>{config.buttonText}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </a>
      </div>

      {/* Optional Subtle Footer */}
      {/* <div className="mt-6 text-gray-500 text-sm">
        Click above to register for the event
      </div> */}
    </div>
  );
};

export default SadaeeWatan;