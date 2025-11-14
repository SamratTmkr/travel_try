import React, { useState } from 'react';
import { AtlasIcon, MenuIcon, XIcon } from './icons';
import type { Page } from '../types';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, isLoggedIn, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', page: 'home' as Page },
    { label: 'Flights', page: 'flights' as Page },
    { label: 'Hotels', page: 'hotels' as Page },
    { label: 'Stories', page: 'stories' as Page },
    { label: 'Help', page: 'home' as Page },
  ];

  const handleLogout = () => {
    onLogout();
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gray-50 px-4 sm:px-8 py-4 flex justify-between items-center relative">
      <div className="flex items-center gap-2">
        <AtlasIcon className="h-8 w-8 text-blue-500" />
        <span className="text-xl sm:text-2xl font-bold text-gray-800">AtlasXplore</span>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            onClick={(e) => { e.preventDefault(); onNavigate(item.page); }}
            className="text-gray-600 hover:text-blue-500 transition-colors duration-200"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <button 
              onClick={() => onNavigate('profile')}
              className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors">
              Profile
            </button>
            <button 
              onClick={handleLogout}
              className="px-6 py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors">
              Logout
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => onNavigate('login')}
              className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors">
              Login
            </button>
            <button 
              onClick={() => onNavigate('signup')}
              className="px-6 py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors">
              Register
            </button>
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
              <a
                key={item.label}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.page);
                  setIsMenuOpen(false);
                }}
                className="text-gray-800 py-2 px-4 rounded-md hover:bg-gray-100 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4 p-4 border-t border-gray-200">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => {
                    onNavigate('profile');
                    setIsMenuOpen(false);
                  }}
                  className="w-full py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    onNavigate('login');
                    setIsMenuOpen(false);
                  }}
                  className="w-full py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    onNavigate('signup');
                    setIsMenuOpen(false);
                  }}
                  className="w-full py-2 rounded-lg bg-[#3A3A3A] text-white font-medium hover:bg-gray-700 transition-colors"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;