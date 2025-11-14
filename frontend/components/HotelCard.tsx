import React from 'react';
import { LocationIcon, StarIcon, HeartIcon } from './icons';

interface HotelCardProps {
  hotel: {
    name: string;
    imageUrl: string;
    imageCount: number;
    address: string;
    rating: number;
    amenitiesCount: number;
    reviewScore: number;
    reviewDescription: string;
    reviewCount: number;
    price: number;
  };
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel }) => {
  return (
    <div className="flex flex-col md:flex-row border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white">
      {/* Image Section */}
      <div className="relative md:w-1/3 lg:w-2/5 xl:w-1/3">
        <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-56 md:h-full object-cover" />
        <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-md">
          {hotel.imageCount} Images
        </div>
      </div>
      
      {/* Info Section */}
      <div className="p-4 flex-grow flex flex-col md:w-2/3 lg:w-3/5 xl:w-2/3">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
          {/* Left part of info */}
          <div className="flex-grow">
            <h3 className="text-xl font-bold text-gray-800">{hotel.name}</h3>
            <p className="text-xs text-gray-500 mt-1 flex items-center">
              <LocationIcon className="w-3 h-3 mr-1" /> {hotel.address}
            </p>
            <div className="flex items-center mt-2">
              <div className="flex items-center">
                {Array.from({ length: hotel.rating }).map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
              <span className="text-xs text-gray-600 ml-2">{hotel.rating} Star Hotel</span>
            </div>
            <p className="text-xs text-blue-600 font-semibold mt-2">{hotel.amenitiesCount}+ Amenities</p>
            <div className="flex items-center gap-2 mt-2 bg-blue-50 text-blue-800 rounded-md p-1.5 text-xs w-fit">
              <span className="font-bold bg-blue-600 text-white rounded-md px-1.5 py-0.5">{hotel.reviewScore}</span>
              <span className="font-semibold">{hotel.reviewDescription}</span>
              <span className="text-gray-600">({hotel.reviewCount} reviews)</span>
            </div>
          </div>
          {/* Right part of info (Price) */}
          <div className="text-right flex-shrink-0 mt-2 sm:mt-0">
             <p className="text-xs text-gray-500">starting from</p>
             <p className="text-2xl font-bold text-red-500">${hotel.price}<span className="text-sm font-normal text-gray-600">/night</span></p>
             <p className="text-xs text-gray-500">excl. tax</p>
          </div>
        </div>

        {/* Bottom part (Actions) */}
        <div className="mt-auto pt-4 flex items-center gap-4 border-t border-gray-100 mt-4">
          <button className="p-2 border border-gray-200 rounded-md text-gray-500 hover:bg-gray-100 hover:text-red-500 transition-colors">
            <HeartIcon className="w-5 h-5" />
          </button>
          <button className="flex-grow py-2.5 px-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm">
            View Place
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
