import React from 'react';
import { HeartIcon } from './icons';

interface FlightLeg {
    time: string;
    duration: string;
    stop: string;
    airline: string;
    route: string;
}

interface FlightCardProps {
  deal: {
    airline: string;
    logoUrl: string;
    rating: number;
    reviews: number;
    departure: FlightLeg;
    return: FlightLeg;
    price: number;
  };
}

const FlightLegDisplay: React.FC<{ leg: FlightLeg }> = ({ leg }) => (
    <div className="flex items-center gap-4 text-sm text-gray-600">
        <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
        <span className="font-semibold text-gray-800">{leg.time}</span>
        <span>{leg.airline}</span>
        <span className="hidden sm:inline">{leg.stop}</span>
        <span className="hidden sm:inline">{leg.duration}</span>
        <span className="hidden md:inline">{leg.route}</span>
    </div>
);


const FlightCard: React.FC<FlightCardProps> = ({ deal }) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="flex flex-col md:flex-row gap-4">
            {/* Airline Logo */}
            <div className="flex-shrink-0 md:w-1/5 flex justify-center items-center p-4 border-b md:border-b-0 md:border-r border-gray-200">
                <img src={deal.logoUrl} alt={`${deal.airline} logo`} className="h-12 object-contain" />
            </div>

            {/* Flight Details */}
            <div className="flex-grow md:w-3/5 space-y-4">
                <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold bg-blue-600 text-white rounded-md px-1.5 py-0.5">{deal.rating}</span>
                    <span className="font-semibold text-gray-800">Very Good</span>
                    <span className="text-gray-500">({deal.reviews} reviews)</span>
                </div>
                <div className="space-y-3">
                    <FlightLegDisplay leg={deal.departure} />
                    <FlightLegDisplay leg={deal.return} />
                </div>
            </div>

            {/* Pricing and Actions */}
            <div className="flex-shrink-0 md:w-1/5 text-center md:text-right border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4 flex flex-col justify-between items-center md:items-end">
                <div>
                    <p className="text-xs text-gray-500">starting from</p>
                    <p className="text-2xl font-bold text-red-500">${deal.price}</p>
                </div>
                <div className="flex items-center gap-2 mt-4 w-full">
                    <button className="p-2.5 border border-gray-200 rounded-md text-gray-500 hover:bg-gray-100 hover:text-red-500 transition-colors">
                        <HeartIcon className="w-5 h-5" />
                    </button>
                    <button className="flex-grow py-2.5 px-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm">
                        View Deals
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default FlightCard;
