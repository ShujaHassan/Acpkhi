import { FiCalendar, FiMapPin, FiArrowRight, FiPlay, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useState } from "react";
import Modal from "react-modal";

import OpeningPoster from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/1.jpg"
import Session1 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/2.jpg"
import Session2 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/3.jpg"
import Session3 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/4.jpg"
import Session4 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/5.jpg"
import Session5 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/6.jpg"
import Session6 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/7.jpg"
import Session7 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/8.jpg"
import Session8 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/9.jpg"
import Session9 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/10.jpg"
import Session10 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/11.jpg"
import Session11 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/12.jpg"
import Session12 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/13.jpg"
import Session13 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/14.jpg"
import Session14 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/15.jpg"
import Session15 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/17.jpg"
import Session16 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/18.jpg"
import Session17 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/19.jpg"
import Session18 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/20.jpg"
import Session19 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/21.jpg"
import Session20 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/22.jpg"
import Session21 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/23.jpg"
import Session22 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/24.jpg"
import Session23 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/25.jpg"
import Session24 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/26.jpg"
import Session25 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/27.jpg"
import Session26 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/28.jpg"
import Session27 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/29.jpg"
import Session28 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/30.jpg"
import Session29 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/31.jpg"
import Session30 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/32.jpg"
import Session31 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/33.jpg"
import Session32 from "/src/assets/auc-assets/gallery-assets/all-sessions-2024/34.jpg"

const fallbackImage = "https://via.placeholder.com/800x450?text=Image+Not+Available";

const events = [
  // first session start here
  {
    id: "jashn-e-Karachi",
    title: "Jashn-e-Karachi",
    poster: OpeningPoster,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 5, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Second session start here
  {
    id: "meinHunKarachiByTabishHashmiAndWaseemBadami",
    title: "Mein Hun Karachi",
    by: "By TabishHashmi And WaseemBadami",
    poster: Session1,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 5, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Third session start here
  {
    id: "urduNazamMeinKarachiKaHissa",
    title: "Urdu Nazm Mein",
    by: "Karachi Ka Hissa",
    poster: Session2,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Fourth session start here
  {
    id: "taqdesiAdabkRoshanChiragh",
    title: "Taqdesi Adab k Roshan Chiragh",
    poster: Session3,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // fifth session start here
  {
    id: "dunyaBadaltiKhwateen",
    title: "Dunya Badalti Khwateen",
    poster: Session4,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Sixth session start here
  {
    id: "kitaboKiRonmayi",
    title: "Kitabo Ki Ronmayi",
    poster: Session5,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Seventh session start here
  {
    id: "bacchoKaAdab",
    title: "Baccho Ka Adab",
    poster: Session6,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Eighth session start here
  {
    id: "aarifaSayedaZehrakSath",
    title: "Aarifa Sayeda Zehra K Sath",
    by: "By Abdullah Sultan",
    poster: Session7,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Ninth session start here
  {
    id: "1843KMCSay2024tak",
    title: "1843 KM C Say 2024 Tak",
    poster: Session8,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // tenth session start here
  {
    id: "governancepeopleforempowerment",
    title: "Governance People for Empowerment",
    poster: Session10,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Eleven session start here
  {
    id: "nayiNasalkNumayindaAawazay",
    title: "Nayi Nasal k Numayinda Aawazay",
    poster: Session11,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Twelve session start here
  {
    id: "javedSiddiquikkhakokamajmooaMerayMohtaram",
    title: "Javed Siddiqui k khako ka Majmooa Meray Mohtaram",
    poster: Session12,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Thirteen session start here
  {
    id: "karachi:kalauraaj",
    title: "Karachi:",
    by: 'Kal aur Aaj',
    poster: Session13,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Fourteen session start here
  {
    id: "pakhtoonsaqafatauradab",
    title: "Pakhtoon Saqafat aur Adab",
    poster: Session14,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Fifteen session start here
  {
    id: "salmangilaniksath",
    title: "Salman Gilani k Sath",
    by: 'By Shakeel Khan',
    poster: Session15,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Sixteen session start here
  {
    id: "dearKarachi",
    title: "Dear Karachi",
    by: `A city's story told through letters`,
    poster: Session16,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Seventeen session start here
  {
    id: "meinhunkarachi",
    title: "Mein Hun Karachi",
    by: 'By Humayun Saeed and Absa Komal',
    poster: Session17,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Eighteen session start here
  {
    id: "meinhunkarachi",
    title: "Mein Hun Karachi",
    by: 'By Mahira Khan and Waseem Badami',
    poster: Session18,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Nineteen session start here
  {
    id: "aalmimushaira-1",
    title: "Aalmi Mushaira-1",
    poster: Session19,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 6, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // Twenty session start here
  {
    id: "asloobayghazal",
    title: "Asloobay Ghazal",
    poster: Session20,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentyOne session start here
  {
    id: "urdutanqeed",
    title: "Urdu Tanqeed",
    poster: Session21,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentyTwo session start here
  {
    id: "aabadikinaqismansoobabandi",
    title: "Aabadi ki Naqis Mansooba Bandi",
    by: 'Pakistan k liye Khatra',
    poster: Session22,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentyThree session start here
  {
    id: "yarkshairadbiforum",
    title: "Yark Shair Adbi Forum",
    poster: Session23,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentyFour session start here
  {
    id: "yaaderaftigah",
    title: "Yaad e Raftigah",
    poster: Session24,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentyFive session start here
  {
    id: "japan:urdukizakhaizzaban",
    title: "Japan:",
    by: 'Urdu ki Zakhira Zaban',
    poster: Session25,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentySix session start here
  {
    id: "maholiyataurglobalwarning",
    title: "Maholiyat Aur Global Warning",
    poster: Session26,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentySeven session start here
  {
    id: "urdukinayibastiya",
    title: "Urdu ki Nayi Bastiya",
    poster: Session27,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentyEight session start here
  {
    id: "Kitabokironumayi",
    title: "Kitabo ki Ronumayi",
    poster: Session28,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  // TwentyNine session start here
  {
    id: "pakistanaurturkiyaksaqaftiaurtijartirishtay",
    title: "Pakistan Aur Turkiya k Saqafti Aur Tijarti Rishtay",
    poster: Session29,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  //  Thirty session start here
  {
    id: "karachiknamaurmusawwar",
    title: "Karachi K Namaur Musawwar",
    poster: Session30,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  //  ThirtyOne session start here
  {
    id: "balochisaqafatoadab",
    title: "Balochi Saqafat o Adab",
    poster: Session31,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
  //  ThirtyTwo session start here
  {
    id: "panjabiadabosaqafat",
    title: "Punjabi Adab o Saqafat",
    poster: Session32,
    description: "",
    gallery: [],
    sessions: [
      {
        date: "December 7, 2024",
        location: "Arts Council Karachi",
      },
    ],
  },
];

Modal.setAppElement("#root");

function AucViewAllSessions() {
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
                  {event.by && (
                    <p className="text-sm text-gray-600 mt-1">{event.by}</p>
                  )}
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

export default AucViewAllSessions;