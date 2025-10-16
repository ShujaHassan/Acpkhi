// src/pages/PtfArtistsPage.js
import { useState, useEffect } from 'react';
import { FiSearch, FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';
import PtfArtistCard from '../../Pages/PtfSubPages/ptfArtistsCard';
import ptfArtistsData from '../../data/PtfArtistsProfile';

const alphabet = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

const PtfArtistsPage = () => {
  const [artists, setArtists] = useState([]);
  const [filteredArtists, setFilteredArtists] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ role: '', category: '', alphabet: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const artistsPerPage = 12;

  useEffect(() => {
    try {
      const sortedData = [...ptfArtistsData].sort((a, b) => a.name.localeCompare(b.name));
      setArtists(sortedData);
      setFilteredArtists(sortedData);
    } catch (error) {
      console.error("Error loading artist data:", error);
    }
  }, []);

  useEffect(() => {
    let results = artists;

    if (searchTerm) {
      results = results.filter(a =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.role.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.role) {
      results = results.filter(a => a.role.toLowerCase() === filters.role.toLowerCase());
    }

    if (filters.category) {
      results = results.filter(a => a.category.toLowerCase() === filters.category.toLowerCase());
    }

    if (filters.alphabet && filters.alphabet !== 'All') {
      results = results.filter(a => a.name.toUpperCase().startsWith(filters.alphabet));
    }

    setFilteredArtists(results);
    setCurrentPage(1);
  }, [searchTerm, filters, artists]);

  const totalArtists = filteredArtists.length;
  const totalPages = Math.ceil(totalArtists / artistsPerPage);
  const indexOfLastArtist = currentPage * artistsPerPage;
  const indexOfFirstArtist = indexOfLastArtist - artistsPerPage;
  const currentArtists = filteredArtists.slice(indexOfFirstArtist, indexOfLastArtist);

  const uniqueRoles = [...new Set(artists.map(a => a.role))];
  const uniqueCategories = [...new Set(artists.map(a => a.category))];

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({ role: '', category: '', alphabet: '' });
  };

  const hasFilters = searchTerm || filters.role || filters.category || filters.alphabet;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      {/* Header with PTF styling */}
      <header className="bg-gradient-to-r from-red-800 to-red-600 text-white py-12 px-4 text-center shadow-md relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')]"></div>
        <div className="max-w-6xl mx-auto relative">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
          >
            Our PTF Artists
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base mb-6 max-w-2xl mx-auto opacity-90"
          >
            Celebrating the brilliant performers shaping Pakistani theatre
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-md mx-auto relative"
          >
            <div className="flex items-center bg-white/20 backdrop-blur-md rounded-full px-4 py-2 shadow-lg">
              <FiSearch className="text-white text-lg mr-2" />
              <input
                type="text"
                placeholder="Search artists..."
                className="flex-1 bg-transparent outline-none text-white placeholder-white/70 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="ml-2 text-white/70 hover:text-white"
                >
                  <FiX size={16} />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Active Filters */}
        {hasFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="text-sm font-medium text-gray-600">Filters:</span>
            {searchTerm && (
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm flex items-center">
                Search: "{searchTerm}"
                <button
                  onClick={() => setSearchTerm('')}
                  className="ml-1.5 text-gray-500 hover:text-gray-700"
                >
                  <FiX size={14} />
                </button>
              </span>
            )}
            {filters.role && (
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm flex items-center">
                Role: {filters.role}
                <button
                  onClick={() => setFilters({ ...filters, role: '' })}
                  className="ml-1.5 text-gray-500 hover:text-gray-700"
                >
                  <FiX size={14} />
                </button>
              </span>
            )}
            {filters.category && (
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm flex items-center">
                Category: {filters.category}
                <button
                  onClick={() => setFilters({ ...filters, category: '' })}
                  className="ml-1.5 text-gray-500 hover:text-gray-700"
                >
                  <FiX size={14} />
                </button>
              </span>
            )}
            <button
              onClick={clearFilters}
              className="text-sm text-red-800 hover:underline ml-2"
            >
              Clear all
            </button>
          </motion.div>
        )}

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 className="text-lg font-semibold text-gray-800">Filter Artists</h3>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-red-800 hover:text-red-600 font-medium flex items-center gap-1 transition-colors"
              >
                <FiX size={16} />
                Clear all filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Role Filter */}
            <div className="relative">
              <select
                className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:border-red-600 focus:ring-1 focus:ring-red-600/20 transition-all"
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
              >
                <option value="">All Roles</option>
                {uniqueRoles.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:border-red-600 focus:ring-1 focus:ring-red-600/20 transition-all"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              >
                <option value="">All Categories</option>
                {uniqueCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* A-Z Filter */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-8">
          <h3 className="text-sm font-medium text-gray-600 mb-3">Browse by name:</h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {alphabet.map(letter => (
              <motion.button
                key={letter}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-10 h-10 flex items-center justify-center rounded-full font-medium transition-all ${filters.alphabet === letter
                    ? 'bg-red-700 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                onClick={() =>
                  setFilters({ ...filters, alphabet: filters.alphabet === letter ? '' : letter })
                }
              >
                {letter}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Result Count */}
        <div className="mb-6 text-center">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{Math.min(indexOfFirstArtist + 1, totalArtists)}-{Math.min(indexOfLastArtist, totalArtists)}</span> of{' '}
            <span className="font-semibold">{totalArtists}</span> artists
          </p>
          {totalArtists === 0 && (
            <div className="mt-8 text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500 text-lg">No artists found matching your criteria</p>
              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-2 bg-red-700 text-white rounded-md hover:bg-red-800 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Artists Cards */}
        {totalArtists > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {currentArtists.map(artist => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <PtfArtistCard artist={artist} />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col items-center mt-8 space-y-4">
                <div className="text-sm text-gray-500">
                  Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded-md border bg-white text-gray-700 disabled:opacity-50 hover:bg-gray-100 transition-colors"
                  >
                    First
                  </button>
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-md border bg-white text-gray-700 disabled:opacity-50 hover:bg-gray-100 transition-colors"
                  >
                    <FiChevronLeft />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-md flex items-center justify-center text-sm font-medium transition-colors ${currentPage === page
                          ? 'bg-red-700 text-white shadow-md'
                          : 'bg-white text-gray-700 hover:bg-gray-100 border'
                        }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-md border bg-white text-gray-700 disabled:opacity-50 hover:bg-gray-100 transition-colors"
                  >
                    <FiChevronRight />
                  </button>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded-md border bg-white text-gray-700 disabled:opacity-50 hover:bg-gray-100 transition-colors"
                  >
                    Last
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default PtfArtistsPage;