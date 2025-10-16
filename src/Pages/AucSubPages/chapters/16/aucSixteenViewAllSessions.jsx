import { FiCalendar, FiMapPin, FiArrowRight, FiPlay, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useState } from "react";
import Modal from "react-modal";

// Import all session images
import OpeningPoster from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Aalmi Mushaira 1st dec AUC 2023.jpg"
import Session1 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Aalmi Mushaira 2nd dec AUC 2023.jpg"
import Session2 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Arfa Syeda Zehra Se Mulaqat.jpg"
import Session3 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/asr e hazir k taqazay.jpg"
import Session4 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/bachon k adab k mashaheer.jpg"
import Session5 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/badalta hua samaaj.jpg"
import Session6 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/balochi zaban o adab k mashaheer.jpg"
import Session7 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Bushra Ansari se Mulaqat.jpg"
import Session8 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Classical Raqs.jpg"
import Session9 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/economics.jpg"
import Session10 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/gaza k qatl e aam.jpg"
import Session11 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Gulzar & Anwar Maqsood.jpg"
import Session12 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Iftitahi Ijlas.jpg"
import Session13 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Ikhtitami Ijlaas.jpg"
import Session14 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/japan mein urdu.jpg"
import Session15 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Jashn-e-Khusro Qawali.jpg"
import Session16 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Javed Siddiqui K Khakon ka Majmoa Ujaly ki Ronumayi.jpg"
import Session17 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/josh malih abadi ek yaad.jpg"
import Session18 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/khawateen ki jidd-o-jehad.jpg"
import Session19 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/kitabon ki ronumayi 2.jpg"
import Session20 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/kitabon ki ronumayi day 4.jpg"
import Session21 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/kitabon ki ronumayi-1.jpg"
import Session22 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/kiya sheher tha.jpg"
import Session23 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/london urdu voice.jpg"
import Session24 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/mir ki teen sadiyan.jpg"
import Session25 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Mirza Ather Baig se Mulaqat.jpg"
import Session26 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/musalman laapata hogaye.jpg"
import Session27 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Mustansar Hussain Tarar se Mulaqat.jpg"
import Session28 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/Noor zaheer k afsanay.jpg"
import Session29 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/pakistan aur UAE.jpg"
import Session30 from "/src/assets/auc-assets/gallery-assets/all-sessions-2023/pakistani film aur dramay.jpg"

const fallbackImage = "https://via.placeholder.com/800x450?text=Image+Not+Available";

// Helper function to extract name from path
const getNameFromPath = (path) => {
  // Remove the path and extension, then replace underscores/dashes with spaces
  const filename = path.split('/').pop().split('.')[0];
  return filename.replace(/[-_]/g, ' ');
};

// Create events array with dynamic names
const events = [
  {
    id: 'Aalmi Mushaira-1',
    title: 'Aalmi Mushaira-1',
    poster: OpeningPoster,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 1, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Aalmi Mushaira 2nd',
    title: 'Aalmi Mushaira 2nd',
    poster: Session1,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Arfa Syeda Zehra Se Mulaqat',
    title: 'Arfa Syeda Zehra Se Mulaqat',
    poster: Session2,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 1, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'asr e hazir k taqazay',
    title: 'Asr e Hazir k Taqazay aur Aaj ka jawaan',
    poster: Session3,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'bachon k adab k mashaheer',
    title: 'Bachon k Adab k Mashaheer',
    poster: Session4,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'badalta hua samaaj',
    title: 'Badalta Hua Samaaj',
    poster: Session5,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'balochi zaban o adab k mashaheer',
    title: 'Balochi Zaban o Adab k Mashaheer',
    poster: Session6,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Bushra Ansari se Mulaqat',
    title: 'Bushra Ansari se Mulaqat',
    poster: Session7,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Classical Raqs',
    title: 'Classical Raqs',
    poster: Session8,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'economics',
    title: 'Mayeshat ki Daldal Nikalnay ka rastay',
    poster: Session9,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'gaza k qatl e aam',
    title: 'Gaza k Qatl e Aam Par Media ka Kirdar',
    poster: Session10,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Gulzar & Anwar Maqsood',
    title: 'Gulzar Ki Batein Anwar Maqsood k Sath',
    poster: Session11,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Iftitahi Ijlas',
    title: 'Iftitahi Ijlas',
    poster: Session12,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "November 30, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Ikhtitami Ijlaas',
    title: 'Ikhtitami Ijlaas',
    poster: Session13,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'japan mein urdu',
    title: 'Japan mein Urdu',
    poster: Session14,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Jashn-e-Khusro Qawali',
    title: 'Jashn-e-Khusro Qawali',
    poster: Session15,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "November 30, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Javed Siddiqui K Khakon ka Majmoa Ujaly ki Ronumayi',
    title: 'Javed Siddiqui K Khakon ka Majmoa Ujaly ki Ronumayi',
    poster: Session16,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'josh malih abadi ek yaad',
    title: 'josh malih abadi ek yaad',
    poster: Session17,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'khawateen ki jidd-o-jehad',
    title: 'khawateen ki jidd-o-jehad aur Challenges',
    poster: Session18,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'kitabon ki ronumayi 2',
    title: 'Kitabon ki Ronumayi 2',
    poster: Session19,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'kitabon ki ronumayi 4',
    title: 'Kitabon ki Ronumayi 4',
    poster: Session20,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'kitabon ki ronumayi 1',
    title: 'Kitabon ki Ronumayi 1',
    poster: Session21,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 1, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'kiya sheher tha',
    title: 'Kiya Sheher tha Kiya log thay',
    poster: Session22,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 1, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'london urdu voice',
    title: 'London Urdu Voice',
    poster: Session23,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 1, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'mir ki teen sadiyan',
    title: 'Mir ki teen Sadiyan',
    poster: Session24,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "November 30, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Mirza Ather Baig se Mulaqat',
    title: 'Mirza Ather Baig se Mulaqat',
    poster: Session25,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "November 30, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'musalman laapata hogaye',
    title: 'Musalman laapata Hogaye',
    poster: Session26,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 1, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Mustansar Hussain Tarar se Mulaqat',
    title: 'Mustansar Hussain Tarar se Mulaqat',
    poster: Session27,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 3, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'Noor zaheer k afsanay',
    title: 'Noor Zaheer k Afsanay',
    poster: Session28,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'pakistan aur UAE',
    title: 'Pakistan aur UAE',
    poster: Session29,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 1, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
  {
    id: 'pakistani film aur dramay',
    title: 'Pakistani Film aur Dramay',
    poster: Session30,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 2, 2023",
        location: "Arts Council Karachi",
      },
    ],
  },
];

Modal.setAppElement("#root");

// Rest of your component code remains the same...
function AucSixteenViewAllSessions() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [posterLoadError, setPosterLoadError] = useState({});

  const openModal = (event) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setSelectedEvent(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex + 1) % selectedEvent.gallery.length
    );
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prevIndex) =>
        (prevIndex - 1 + selectedEvent.gallery.length) %
        selectedEvent.gallery.length
    );
  };

  const handlePosterError = (eventId) => {
    setPosterLoadError((prev) => ({ ...prev, [eventId]: true }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1 hover:scale-[1.02]"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100">
                <img
                  src={posterLoadError[event.id] ? fallbackImage : event.poster}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={() => handlePosterError(event.id)}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-lg font-semibold tracking-wide">
                    View Gallery
                  </span>
                </div>
              </div>

              <div className="p-5 flex-grow flex flex-col">
                <div className="mb-3">
                  <h2 className="text-xl font-bold text-gray-900 line-clamp-2">
                    {event.title}
                  </h2>
                </div>

                <div className="space-y-3 mb-4 flex-grow">
                  {event.sessions.map((session, index) => (
                    <div
                      key={index}
                      className="border-l-4 border-[#B90602] pl-3 py-1 bg-gray-50 rounded-r"
                    >
                      <div className="flex items-center text-sm text-gray-700">
                        <FiCalendar className="mr-2 min-w-[16px] text-[#B90602]" />
                        <span>{session.date}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <FiMapPin className="mr-2 min-w-[16px] text-[#B90602]" />
                        <span className="truncate">{session.location}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => openModal(event)}
                  className="mt-auto w-full bg-[#B90602] hover:bg-[#9a0500] text-white py-2 px-4 rounded-lg flex items-center justify-center transition-all duration-300 text-sm font-medium group-hover:shadow-md"
                >
                  View Gallery <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Event Gallery"
        className="modal-content bg-white rounded-xl shadow-2xl w-full max-w-4xl mx-auto my-12 overflow-auto max-h-[90vh] transform transition-all duration-300"
        overlayClassName="modal-overlay fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      >
        {selectedEvent && (
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                {selectedEvent.title}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-800 text-2xl p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
              >
                <FiX />
              </button>
            </div>

            {selectedEvent.description && (
              <p className="text-gray-600 mb-6 leading-relaxed">
                {selectedEvent.description}
              </p>
            )}

            <div className="relative mb-8">
              {selectedEvent.gallery[currentImageIndex] ? (
                <img
                  src={selectedEvent.gallery[currentImageIndex]}
                  alt={`${selectedEvent.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-auto max-h-[60vh] object-contain rounded-lg shadow mx-auto transition-opacity duration-300"
                  onError={(e) => {
                    e.target.src = fallbackImage;
                    e.target.className =
                      "w-full h-64 object-cover rounded-lg shadow mx-auto";
                  }}
                />
              ) : (
                <div className="w-full h-64 bg-gray-100 flex items-center justify-center rounded-lg">
                  <span className="text-gray-500">No gallery images available</span>
                </div>
              )}

              {selectedEvent.gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 text-gray-800 p-2 rounded-full shadow hover:bg-white transition-all duration-200 md:left-4 md:p-3"
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 text-gray-800 p-2 rounded-full shadow hover:bg-white transition-all duration-200 md:right-4 md:p-3"
                  >
                    <FiChevronRight size={20} />
                  </button>
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                    {selectedEvent.gallery.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${index === currentImageIndex
                            ? "bg-[#B90602] scale-125"
                            : "bg-gray-300"
                          }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {selectedEvent.youtubeVideo && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center text-gray-900">
                  <FiPlay className="mr-2 text-[#B90602]" /> Highlights
                </h3>
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    src={selectedEvent.youtubeVideo}
                    className="w-full h-64 md:h-80 rounded-lg shadow"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default AucSixteenViewAllSessions;