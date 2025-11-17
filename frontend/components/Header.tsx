import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AtlasIcon, MenuIcon, XIcon } from './icons';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Flights', path: '/flights' },
    { label: 'Hotels', path: '/hotels' },
    { label: 'Stories', path: '/stories' },
  ];

  const handleLogout = () => {
    onLogout();
    setIsMenuOpen(false);
    navigate('/');
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gray-50 px-4 sm:px-8 py-4 flex justify-between items-center relative">
      <Link to="/" className="flex items-center gap-2" onClick={handleNavClick}>
        <AtlasIcon className="h-8 w-8 text-blue-500" />
        <span className="text-xl sm:text-2xl font-bold text-gray-800">AtlasXplore</span>
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex items-center gap-8">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="text-gray-600 hover:text-blue-500 transition-colors duration-200"
            onClick={handleNavClick}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <Link
              to="/profile"
              className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Profile
            </Link>
            <button 
              onClick={handleLogout}
              className="px-6 py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors"
            >
              Register
            </Link>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">Open main menu</span>
          {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div id="mobile-menu" className="absolute top-full left-0 w-full bg-white shadow-lg lg:hidden z-20 rounded-b-2xl">
          <nav className="flex flex-col p-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className="text-gray-800 py-2 px-4 rounded-md hover:bg-gray-100 transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-4 p-4 border-t border-gray-200">
            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  onClick={handleNavClick}
                  className="w-full text-center py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={handleNavClick}
                  className="w-full text-center py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={handleNavClick}
                  className="w-full text-center py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;