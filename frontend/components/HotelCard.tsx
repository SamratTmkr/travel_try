import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { LocationIcon, StarIcon, HeartIcon, WifiIcon, CoffeeIcon, CarIcon, XIcon, CheckIcon } from './icons';
import { Hotel, bookHotel } from '../services/hotelService';

interface HotelCardProps {
  hotel: Hotel;
  onSelect?: () => void;
  onSave?: (hotel: Hotel) => void;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel, onSelect, onSave }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  
  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    if (onSave) {
      onSave(hotel);
    }
  };

  return (
    <div 
      className="flex flex-col md:flex-row border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white cursor-pointer"
      onClick={onSelect}
    >
      {/* Image Section */}
      <div className="relative md:w-1/3 lg:w-2/5 xl:w-1/3">
        <img 
          src={hotel.imageUrl} 
          alt={hotel.name} 
          className="w-full h-56 md:h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/400x300?text=Hotel+Image';
          }}
        />
        <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-md">
          {hotel.imageCount} Images
        </div>
        {hotel.freeCancellation && (
          <div className="absolute bottom-3 left-3 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-md">
            Free Cancellation
          </div>
        )}
      </div>
      
      {/* Info Section */}
      <div className="p-4 flex-grow flex flex-col md:w-2/3 lg:w-3/5 xl:w-2/3">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
          {/* Left part of info */}
          <div className="flex-grow">
            <h3 className="text-xl font-bold text-gray-800">{hotel.name}</h3>
            <p className="text-xs text-gray-500 mt-1 flex items-center">
              <LocationIcon className="w-3 h-3 mr-1 flex-shrink-0" /> 
              <span className="truncate">{hotel.address}, {hotel.city}, {hotel.country}</span>
            </p>
            
            <div className="flex items-center mt-2">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon 
                    key={i} 
                    className={`w-4 h-4 ${i < hotel.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <span className="text-xs text-gray-600 ml-2">{hotel.rating} Star Hotel</span>
              <span className="text-xs text-gray-400 mx-2">•</span>
              <span className="text-xs text-gray-500">{hotel.distanceFromCenter} km from center</span>
            </div>
            
            {/* Amenities */}
            <div className="flex flex-wrap gap-2 mt-3">
              {hotel.wifi && (
                <span className="flex items-center text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  <WifiIcon className="w-3 h-3 mr-1" /> WiFi
                </span>
              )}
              {hotel.breakfastIncluded && (
                <span className="flex items-center text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  <CoffeeIcon className="w-3 h-3 mr-1" /> Breakfast
                </span>
              )}
              {hotel.parking && (
                <span className="flex items-center text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  <CarIcon className="w-3 h-3 mr-1" /> Parking
                </span>
              )}
              {hotel.pool && (
                <span className="flex items-center text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8 4m0 0L4 7m16 0l-8-4m0 0v17m0 0l8-4m-8 4l-8-4" />
                  </svg>
                  Pool
                </span>
              )}
              
              {(hotel.amenities || []).length > 4 && (
                <span className="text-xs text-blue-600 font-medium">+{(hotel.amenities || []).length - 4} more</span>
              )}
            </div>
            
            <div className="flex items-center gap-2 mt-3 bg-blue-50 text-blue-800 rounded-md p-1.5 text-xs w-fit">
              <span className="font-bold bg-blue-600 text-white rounded-md px-1.5 py-0.5">
                {hotel.reviewScore.toFixed(1)}
              </span>
              <span className="font-semibold">{hotel.reviewDescription}</span>
              <span className="text-gray-600">({hotel.reviewCount} reviews)</span>
            </div>
          </div>
          
          {/* Right part of info (Price) */}
          <div className="text-right flex-shrink-0 mt-2 sm:mt-0">
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-2xl font-bold text-red-500">
              ${hotel.price.toFixed(2)}
              <span className="text-sm font-normal text-gray-600">/night</span>
            </p>
            {hotel.breakfastIncluded && (
              <p className="text-xs text-green-600 font-medium">Breakfast included</p>
            )}
            <p className="text-xs text-gray-500">excl. tax</p>
          </div>
        </div>

        {/* Bottom part (Actions) */}
        <div className="mt-auto pt-4 flex items-center gap-4 border-t border-gray-100 mt-4">
          <button 
            className={`p-2 border rounded-md transition-colors ${
              isSaved 
                ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100' 
                : 'border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-red-500'
            }`}
            onClick={handleSaveClick}
            aria-label={isSaved ? 'Remove from saved' : 'Save to wishlist'}
          >
            <HeartIcon className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button 
            className="flex-1 py-2.5 px-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-sm"
            onClick={async (e) => {
              e.stopPropagation();
              setIsBooking(true);
              try {
                const user = JSON.parse(localStorage.getItem('user') || '{}');
                const booking = await bookHotel({
                  hotelId: hotel.id,
                  hotelName: hotel.name,
                  userId: user?._id || undefined,
                  checkIn: new Date().toISOString(),
                  checkOut: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
                  guests: 1,
                  rooms: 1,
                  totalPrice: hotel.price
                });
                toast.success(`Hotel booked! Reference: ${booking.bookingReference || booking._id}`);
              } catch (err: any) {
                console.error(err);
                toast.error(err?.response?.data?.message || 'Failed to book hotel');
              } finally {
                setIsBooking(false);
              }
            }}
            disabled={isBooking}
          >
            {isBooking ? 'Booking...' : 'Book'}
          </button>
          <button 
            className="flex-grow py-2.5 px-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm"
            onClick={(e) => {
              e.stopPropagation();
              if (onSelect) onSelect();
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
