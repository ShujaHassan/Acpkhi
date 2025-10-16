import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown, FaChevronRight, FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";

// ACP Logo
import acpLogo from '/src/assets/acp-logo-and-hero-img/acp-logo-fullName-white.png';

// Sadaa e Watan Logo
import SewLogo from "/src/assets/Upcoming-events-img/Sadaa-e-Watan Logo.png";

import centerimg from "/src/assets/auc-assets/Untitled-1.png";

const SewNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState({});
  const [isSubSubMenuOpen, setIsSubSubMenuOpen] = useState({});
  const location = useLocation();
  const navRef = useRef(null);

  // Close menu on route change and outside clicks
  useEffect(() => {
    setIsMenuOpen(false);
    setIsSubMenuOpen({});
    setIsSubSubMenuOpen({});
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
        setIsSubMenuOpen({});
        setIsSubSubMenuOpen({});
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Toggle submenu
  const toggleSubMenu = (menu, event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsSubMenuOpen((prev) => ({
      ...Object.keys(prev).yellowuce((acc, key) => ({ ...acc, [key]: false }), {}),
      [menu]: !prev[menu],
    }));
    setIsSubSubMenuOpen({});
  };

  // Check if link is active
  const isActiveLink = (path) => location.pathname === path;

  // NavLink component
  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className={`block py-2 px-4 text-white hover:text-white hover:bg-yellow-800 rounded-md transition-colors duration-200 ${isActiveLink(to) ? "text-white font-semibold bg-yellow-700" : "font-medium"
        }`}
    >
      {children}
    </Link>
  );

  return (
    <header className="bg-gradient-to-r from-black/80 to-black/90 sticky top-0 z-50 shadow-md">
      <nav
        className="h-[100px] max-w-screen-xl flex items-center justify-between mx-auto px-4 sm:px-6 lg:px-8"
        ref={navRef}
      >
        {/* ACP X PLF Logo */}
        <div className="flex items-center gap-2 h-full">
          <Link to="/" className="h-full flex items-center">
            <img
              src={acpLogo}
              alt="ACP Logo"
              className="object-contain w-auto max-h-[100px] max-w-[150px] sm:max-h-[100px] lg:max-h-[100px]"
            />
          </Link>

          <Link to="/" className="h-full flex items-center">
            <img
              src={centerimg}
              alt="Line"
              className="object-contain w-auto max-h-[150px] max-w-[200px] sm:max-h-[150px] lg:max-h-[150px]"
            />
          </Link>
          <Link to="/festival/sadaaeWatan" className="h-full flex items-center">
            <img
              src={SewLogo}
              alt="Sadaa e Watan Logo"
              className="object-contain w-auto max-h-[150px] max-w-[150px] sm:max-h-[150px] lg:max-h-[150px]"
            />
          </Link>
        </div>

        {/* Hamburger Icon */}
        <button onClick={toggleMenu} className="text-white lg:hidden">
          {isMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
        </button>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex space-x-0.5 items-center ms-2">
          <li><NavLink to="/festival/sadaaeWatan">Home</NavLink></li>
          <li><NavLink to="/festival/sadaaeWatan/about">About</NavLink></li>
          {/* <li><NavLink to="/festival/sew/events">Events</NavLink></li>
          <li><NavLink to="/festival/sew/gallery">Gallery</NavLink></li> */}
          <li><NavLink to="/festival/sadaaeWatan/contactUs">Contact Us</NavLink></li>
        </ul>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed top-0 right-0 w-4/5 max-w-xs h-full bg-black/95 z-50 transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-700">
            <h2 className="text-white font-bold text-lg">Menu</h2>
            <button onClick={toggleMenu} className="text-white">
              <FaTimes />
            </button>
          </div>
          <ul className="flex flex-col p-4 space-y-2 text-white">
            <li><NavLink to="/festival/sadaaeWatan">Home</NavLink></li>
            <li><NavLink to="/festival/sadaaeWatan/about">About</NavLink></li>
            {/* <li><NavLink to="/festival/sew/events">Events</NavLink></li>
            <li><NavLink to="/festival/sew/gallery">Gallery</NavLink></li> */}
            <li><NavLink to="/festival/sadaaeWatan/contact">Contact Us</NavLink></li>
            <li>
              <Link
                to="/"
                className="block w-full text-center px-4 py-2 mt-2 text-white bg-yellow-700 rounded-md hover:bg-yellow-800 transition duration-200"
              >
                Back to ACP Home
              </Link>
            </li>
            {/* Social Media Icons in Mobile Menu */}
            <li>
              <div className="flex justify-center space-x-4 mt-4">
                {[
                  {
                    href: "https://www.instagram.com/acpkhiofficial",
                    icon: <FaInstagram className="h-6 w-6" />,
                    alt: "Instagram",
                  },
                  {
                    href: "https://www.facebook.com/ACPKHI/",
                    icon: <FaFacebookF className="h-6 w-6" />,
                    alt: "Facebook",
                  },
                  {
                    href: "https://www.tiktok.com/@acpkhi",
                    icon: <FaTiktok className="h-6 w-6" />,
                    alt: "TikTok",
                  },
                  {
                    href: "https://youtube.com/@acpkhi",
                    icon: <FaYoutube className="h-6 w-6" />,
                    alt: "YouTube",
                  },
                ].map((item) => (
                  <a
                    key={item.alt}
                    href={item.href}
                    className="text-white hover:text-yellow-700 transition duration-300"
                    aria-label={item.alt}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </nav>

      {/* Social Media Sidebar (Desktop Only) */}
      <div className="hidden md:block fixed top-1/2 transform -translate-y-1/2 right-0 z-50">
        <div className="bg-black text-white p-2 rounded-l-lg shadow-lg">
          <div className="space-y-4">
            {[
              { href: "https://www.instagram.com/acpkhiofficial", icon: <FaInstagram className="h-6 w-6" />, alt: "Instagram" },
              { href: "https://www.facebook.com/ACPKHI/", icon: <FaFacebookF className="h-6 w-6" />, alt: "Facebook" },
              { href: "https://www.tiktok.com/@acpkhi", icon: <FaTiktok className="h-6 w-6" />, alt: "TikTok" },
              { href: "https://youtube.com/@acpkhi", icon: <FaYoutube className="h-6 w-6" />, alt: "YouTube" },
            ].map((item) => (
              <a
                key={item.alt}
                href={item.href}
                className="block text-white hover:text-yellow-700 transition duration-300"
                aria-label={item.alt}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default SewNavbar;