import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { HeartIcon, StarIcon } from './icons';
import { FlightLeg, bookFlight } from '../services/flightService';

interface FlightCardProps {
  flight: FlightLeg & {
    airlineLogo?: string;
    rating?: number;
    reviews?: number;
  };
  onSelect?: () => void;
}

const FlightLegDisplay: React.FC<{ leg: FlightLeg }> = ({ leg }) => {
    const stopsText = leg.stops === 0 ? 'Non-stop' : `${leg.stops} stop${leg.stops > 1 ? 's' : ''}`;
    
    return (
        <div className="flex flex-col gap-1 text-sm text-gray-600">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800 text-sm sm:text-base">{leg.departure.time}</span>
                    <span className="text-gray-400">→</span>
                    <span className="font-semibold text-gray-800 text-sm sm:text-base">{leg.arrival.time}</span>
                </div>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{leg.duration}</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                <span className="font-medium">{leg.airline} {leg.flightNumber}</span>
                <span className="hidden sm:inline-block w-1 h-1 bg-gray-300 rounded-full"></span>
                <span className="sm:hidden">{stopsText}</span>
                <span className="hidden sm:inline-block">{stopsText}</span>
                <span className="hidden sm:inline-block w-1 h-1 bg-gray-300 rounded-full"></span>
                <span className="truncate">{leg.departure.airport} → {leg.arrival.airport}</span>
            </div>
        </div>
    );
};


const FlightCard: React.FC<FlightCardProps> = ({ flight, onSelect }) => {
  const navigate = useNavigate();
  const rating = flight.rating ?? 4.5; // Default rating if not provided
  const reviews = flight.reviews ?? 0;
  const [isBooking, setIsBooking] = useState(false);

  const handleBookNow = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the parent's onClick
    if (onSelect) {
      onSelect();
      return;
    }
    
    try {
      setIsBooking(true);
      // Navigate to booking page with flight data
      navigate('/book-flight', { state: { flight } });
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Failed to initiate booking. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };
  
  return (
    <div 
      className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer overflow-hidden"
      onClick={onSelect}
    >
        <div className="flex flex-col sm:flex-row">
            {/* Airline Logo */}
            <div className="flex-shrink-0 sm:w-1/5 flex justify-center items-center p-3 sm:p-4 border-b sm:border-b-0 sm:border-r border-gray-200 bg-gray-50">
                <img 
                    src={flight.airlineLogo || `https://via.placeholder.com/100x40?text=${flight.airline}`} 
                    alt={`${flight.airline} logo`} 
                    className="h-10 sm:h-12 w-auto object-contain" 
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/100x40?text=${flight.airline}`;
                    }}
                />
            </div>

            {/* Flight Details */}
            <div className="flex-grow p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center bg-blue-50 text-blue-700 rounded-md px-2 py-0.5 text-xs">
                            <StarIcon className="w-3 h-3 fill-current mr-1" />
                            <span className="font-semibold">{rating.toFixed(1)}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                            {reviews > 0 ? `(${reviews} review${reviews !== 1 ? 's' : ''})` : 'No reviews'}
                        </span>
                    </div>
                    <div className="hidden sm:block text-right">
                        <p className="text-xs text-gray-500">starting from</p>
                        <p className="text-xl font-bold text-red-500">${flight.price.toLocaleString()}</p>
                    </div>
                </div>
                
                <div className="mt-3 space-y-3">
                    <FlightLegDisplay leg={flight} />
                    {flight.returnDate && (
                        <div className="mt-2 pt-3 border-t border-gray-100">
                            <p className="text-xs font-medium text-gray-500 mb-1">Return</p>
                            <FlightLegDisplay 
                                leg={{
                                    ...flight,
                                    departure: flight.arrival,
                                    arrival: flight.departure,
                                }} 
                            />
                        </div>
                    )}
                </div>

                {/* Mobile Price and Actions */}
                <div className="mt-4 pt-4 border-t border-gray-100 sm:hidden">
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-xs text-gray-500">Price per person</p>
                                <p className="text-lg font-bold text-red-500">${flight.price.toLocaleString()}</p>
                            </div>
                            <button 
                                className="p-2 border border-gray-200 rounded-md text-gray-500 hover:bg-gray-100 hover:text-red-500 transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // Handle save to wishlist
                                }}
                            >
                                <HeartIcon className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <button 
                                className="w-full py-2.5 bg-blue-500 text-white rounded-md font-medium text-sm hover:bg-blue-600 transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (onSelect) {
                                        onSelect();
                                    } else {
                                        navigate(`/flight/${flight.id}`);
                                    }
                                }}
                            >
                                View Details
                            </button>
                            <button
                                className="w-full py-2.5 bg-green-600 text-white rounded-md font-medium text-sm hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                                onClick={async (e) => {
                                    e.stopPropagation();
                                    setIsBooking(true);
                                    try {
                                        const user = JSON.parse(localStorage.getItem('user') || '{}');
                                        const booking = await bookFlight({
                                            flightId: flight.id,
                                            userId: user?._id || undefined,
                                            passengers: 1,
                                            cabinClass: 'economy',
                                            totalPrice: flight.price
                                        });
                                        toast.success(`Flight booked! Reference: ${booking.bookingReference || booking._id}`);
                                    } catch (err: any) {
                                        console.error(err);
                                        toast.error(err?.response?.data?.message || 'Failed to book flight');
                                    } finally {
                                        setIsBooking(false);
                                    }
                                }}
                                disabled={isBooking}
                            >
                                {isBooking ? 'Booking...' : 'Book Now'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop Price and Actions */}
            <div className="hidden sm:flex sm:flex-col sm:justify-between sm:w-1/4 p-4 border-t sm:border-t-0 sm:border-l border-gray-200">
                <div className="text-right">
                    <p className="text-xs text-gray-500">per person</p>
                    <p className="text-xl font-bold text-red-500">${flight.price.toLocaleString()}</p>
                </div>
                <div className="mt-4 space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total for 1 traveler</span>
                        <button 
                            className="p-2 -mr-2 text-gray-500 hover:text-red-500 transition-colors"
                            onClick={(e) => {
                                e.stopPropagation();
                                // Handle save to wishlist
                            }}
                            title="Save to wishlist"
                        >
                            <HeartIcon className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="space-y-2">
                        <button 
                            className="w-full py-2.5 bg-blue-500 text-white rounded-md font-medium text-sm hover:bg-blue-600 transition-colors"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (onSelect) {
                                    onSelect();
                                } else {
                                    navigate(`/flight/${flight.id}`);
                                }
                            }}
                        >
                            View Details
                        </button>
                        <button 
                            className="w-full py-2.5 bg-green-600 text-white rounded-md font-medium text-sm hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                            onClick={async (e) => {
                                e.stopPropagation();
                                if (onSelect) {
                                    onSelect();
                                    return;
                                }
                                
                                setIsBooking(true);
                                try {
                                    const user = JSON.parse(localStorage.getItem('user') || '{}');
                                    const booking = await bookFlight({
                                        flightId: flight.id,
                                        userId: user?._id || undefined,
                                        passengers: 1,
                                        cabinClass: 'economy',
                                        totalPrice: flight.price
                                    });
                                    toast.success(`Flight booked! Reference: ${booking.bookingReference || booking._id}`);
                                } catch (err: any) {
                                    console.error(err);
                                    toast.error(err?.response?.data?.message || 'Failed to book flight');
                                } finally {
                                    setIsBooking(false);
                                }
                            }}
                            disabled={isBooking}
                        >
                            {isBooking ? 'Booking...' : 'Book Now'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default FlightCard;
