import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Events', path: '/events' },
  { name: 'Team', path: '/team' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

const NavItem: React.FC<{ path: string; name: string; onClick: () => void }> = ({ path, name, onClick }) => {
  return (
    <NavLink
      to={path}
      onClick={onClick}
      className={({ isActive }) =>
        `text-[15px] lg:text-[17px] font-semibold px-3 py-2 whitespace-nowrap relative transition-all duration-300 group ${isActive
          ? 'text-cyan-400'
          : 'text-white/90 hover:text-cyan-400'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {name}
          <span
            className={`absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-300 origin-left ${isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
          />
        </>
      )}
    </NavLink>
  );
};

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setIsVisible(false);
        setIsMobileMenuOpen(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'
          } bg-[#050d1a]/40 backdrop-blur-xl border-b border-blue-500/15`}
      >
        <div className="flex items-center justify-between h-[90px] lg:h-[100px] px-4 lg:px-12">

          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0 ml-4 lg:ml-8">
            <img
              src="/logo-removebg-preview.png"
              alt="BVRIT ACM Logo"
              className="h-[80px] lg:h-[100px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex mx-auto items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <NavItem key={link.name} {...link} onClick={() => { }} />
            ))}
          </nav>

          {/* CTA Button + Theme Toggle (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-12 h-12 rounded-full bg-white/10 dark:bg-white/10 border border-white/10 flex items-center justify-center hover:bg-cyan-500/20 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {theme === 'dark' ? (
                <Sun size={20} className="text-yellow-300" />
              ) : (
                <Moon size={20} className="text-slate-800" />
              )}
            </button>

            <Link
              to="/events"
              className="inline-flex bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-[15px] font-bold px-6 py-3 rounded-full shadow-[0_4px_14px_rgba(37,99,235,0.35)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              View Events
            </Link>
          </div>

          {/* Theme Toggle + Mobile Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-cyan-500/20 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {theme === 'dark' ? (
                <Sun size={18} className="text-yellow-300" />
              ) : (
                <Moon size={18} className="text-slate-800" />
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex flex-col justify-center items-center w-10 h-10 rounded-xl bg-white/5 border border-blue-400/20 transition-all"
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[3px]' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white rounded-full mt-1 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white rounded-full mt-1 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#050d1a]/95 backdrop-blur-xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div className={`relative z-10 flex flex-col items-center justify-center h-full transition-all duration-500 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link, idx) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-2xl font-bold tracking-wide transition-all duration-300 ${isActive ? 'text-cyan-400' : 'text-white/80 hover:text-cyan-400'
                  }`
                }
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/events"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-10 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-lg font-bold px-10 py-4 rounded-full shadow-lg shadow-blue-600/30"
          >
            View Events
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;