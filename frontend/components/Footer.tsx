import React from 'react';
import { AtlasIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const Footer: React.FC = () => {
  const footerLinks = {
    Company: ['About Us', 'Blog', 'Careers', 'Contact Us'],
    Support: ['Help Center', 'Safety Center', 'Community Guidelines'],
    Legal: ['Cookies Policy', 'Privacy Policy', 'Terms of Service'],
  };

  return (
    <footer className="bg-gray-50 text-gray-600 px-4 sm:px-8 py-12 rounded-b-3xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        {/* Brand Info */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <AtlasIcon className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold text-gray-800">AtlasXplore</span>
          </div>
          <p className="text-sm">
            Plan and book your perfect trip with expert advice, travel tips, destination information and inspiration from us.
          </p>
        </div>
        
        {/* Links */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h3 className="font-semibold text-gray-800 mb-4">{title}</h3>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link}>
                  <a href="#" className="hover:text-blue-500 transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row justify-between items-center text-sm">
        <p className="order-2 sm:order-1 mt-4 sm:mt-0">&copy; {new Date().getFullYear()} AtlasXplore. All rights reserved.</p>
        <div className="flex gap-4 order-1 sm:order-2">
          <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-600"><FacebookIcon className="w-5 h-5" /></a>
          <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-blue-400"><TwitterIcon className="w-5 h-5" /></a>
          <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-pink-500"><InstagramIcon className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
