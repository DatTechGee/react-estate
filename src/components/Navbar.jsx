import { useEffect, useState } from 'react';
import { assets } from '../assets/assets';

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle body scroll lock for mobile menu
  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? 'hidden' : 'auto';
    return () => (document.body.style.overflow = 'auto');
  }, [showMobileMenu]);

  // Detect scroll to apply sticky background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setScrolled(true);
      else setScrolled(false);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32">
        {/* Logo */}
        <img
          src={assets.logo}
          alt="Company Logo"
          className={`w-28 md:w-32 transition-all duration-300 ${
            scrolled ? 'brightness-90' : 'brightness-100'
          }`}
        />

        {/* Desktop Menu */}
        <ul
          className={`hidden md:flex gap-8 text-[17px] transition-colors duration-300 ${
            scrolled ? 'text-gray-700' : 'text-white'
          }`}
        >
          <a href="#Header" className="hover:text-red-500 transition">
            Home
          </a>
          <a href="#About" className="hover:text-red-500 transition">
            About
          </a>
          <a href="#Projects" className="hover:text-red-500 transition">
            Projects
          </a>
          <a href="#Testimonials" className="hover:text-red-500 transition">
            Testimonials
          </a>
        </ul>

        {/* Sign Up Button */}
        <button
          className={`hidden md:block px-8 py-2 rounded-full font-medium shadow-sm transition-all duration-300 ${
            scrolled
              ? 'bg-black text-white hover:bg-gray-800'
              : 'bg-white text-gray-800 hover:bg-gray-100'
          }`}
        >
          Sign Up
        </button>

        {/* Mobile Menu Icon */}
        <img
          onClick={() => setShowMobileMenu(true)}
          src={assets.menu_icon}
          alt="Open Menu"
          className={`md:hidden w-7 cursor-pointer transition-all duration-300 ${
            scrolled ? 'invert' : ''
          }`}
        />
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed md:hidden top-0 right-0 h-screen bg-white shadow-lg transition-all duration-300 ease-in-out ${
          showMobileMenu ? 'w-3/4 sm:w-1/2' : 'w-0 overflow-hidden'
        }`}
      >
        <div className="flex justify-end p-6">
          <img
            onClick={() => setShowMobileMenu(false)}
            src={assets.cross_icon}
            alt="Close Menu"
            className="w-6 cursor-pointer"
          />
        </div>
        <ul className="flex flex-col items-center gap-6 text-lg font-medium text-gray-700">
          {['Home', 'About', 'Projects', 'Testimonials'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="hover:text-red-500 transition-colors duration-300"
              onClick={() => setShowMobileMenu(false)}
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => setShowMobileMenu(false)}
            className="bg-black text-white px-8 py-2 rounded-full mt-4 hover:bg-gray-800 transition"
          >
            Sign Up
          </button>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
