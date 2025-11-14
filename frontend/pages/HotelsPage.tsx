import React, { useState } from 'react';
import HotelCard from '../components/HotelCard';
import { BuildingIcon, CalendarIcon, UserIcon, SearchIcon, ChevronUpIcon, ChevronDownIcon } from '../components/icons';

const hotelsData = [
  {
    name: 'CVK Park Bosphorus Hotel Istanbul',
    imageUrl: 'https://picsum.photos/seed/istanbul-hotel/400/400',
    imageCount: 4,
    address: 'Gumussuyu Mah, Inonu Cad, No:8, New York 34437',
    rating: 5,
    amenitiesCount: 20,
    reviewScore: 4.2,
    reviewDescription: 'Very Good',
    reviewCount: 71,
    price: 240,
  },
  {
    name: 'The Plaza Hotel',
    imageUrl: 'https://picsum.photos/seed/plaza-hotel/400/400',
    imageCount: 9,
    address: 'Kurucesme Mah. No: 40 Sultanahmet, New York 124567',
    rating: 4,
    amenitiesCount: 30,
    reviewScore: 4.3,
    reviewDescription: 'Very Good',
    reviewCount: 59,
    price: 100,
  },
  {
    name: 'The New Yorker Hotel',
    imageUrl: 'https://picsum.photos/seed/new-yorker-hotel/400/400',
    imageCount: 9,
    address: 'abcd No. 40 Sultanahmet, La 330051',
    rating: 5,
    amenitiesCount: 15,
    reviewScore: 4.2,
    reviewDescription: 'Very Good',
    reviewCount: 52,
    price: 144,
  },
   {
    name: 'Eresin Hotels Sultanahmet - Boutique Class',
    imageUrl: 'https://picsum.photos/seed/boutique-hotel/400/400',
    imageCount: 8,
    address: 'Kucukayasofya No. 40, Loss Angeles 657788',
    rating: 5,
    amenitiesCount: 20,
    reviewScore: 4.2,
    reviewDescription: 'Very Good',
    reviewCount: 34,
    price: 200,
  },
];

const FilterCheckbox: React.FC<{ label: string }> = ({ label }) => (
  <label className="flex items-center space-x-2 text-sm text-gray-700">
    <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
    <span>{label}</span>
  </label>
);

const HotelsPage: React.FC = () => {
    const [freebiesOpen, setFreebiesOpen] = useState(true);
    const [amenitiesOpen, setAmenitiesOpen] = useState(true);

    return (
        <div className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-screen-xl mx-auto">
                {/* Search Section */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
                        <div className="relative">
                            <label className="text-xs text-gray-500">Enter Destination</label>
                            <div className="flex items-center mt-1">
                                <BuildingIcon className="absolute left-3 w-5 h-5 text-gray-400" />
                                <input type="text" defaultValue="USA, New York" className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-xs text-gray-500">Check In</label>
                             <div className="flex items-center mt-1">
                                <input type="text" defaultValue="March 07, 2025" className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                                <CalendarIcon className="absolute right-3 w-5 h-5 text-gray-400" />
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-xs text-gray-500">Check Out</label>
                             <div className="flex items-center mt-1">
                                <input type="text" defaultValue="March 07, 2025" className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                                <CalendarIcon className="absolute right-3 w-5 h-5 text-gray-400" />
                            </div>
                        </div>
                        <div className="flex items-end gap-2">
                             <div className="relative w-full">
                                <label className="text-xs text-gray-500">Rooms & Guests</label>
                                <div className="flex items-center mt-1">
                                    <UserIcon className="absolute left-3 w-5 h-5 text-gray-400" />
                                    <input type="text" defaultValue="1 Room, 2 guests" className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                            </div>
                            <button className="p-3 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                                <SearchIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
                
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <aside className="w-full lg:w-1/4 xl:w-1/5">
                        <h2 className="text-xl font-bold mb-4">Filters</h2>
                        <div className="space-y-6">
                            <div>
                                <button onClick={() => setFreebiesOpen(!freebiesOpen)} className="w-full flex justify-between items-center font-semibold text-left">
                                    Freebies {freebiesOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                                </button>
                                {freebiesOpen && (
                                    <div className="mt-4 space-y-3 pl-2">
                                        <FilterCheckbox label="Free breakfast" />
                                        <FilterCheckbox label="Free parking" />
                                        <FilterCheckbox label="Free internet" />
                                        <FilterCheckbox label="Free airport shuttle" />
                                        <FilterCheckbox label="Free cleaning services" />
                                    </div>
                                )}
                            </div>
                             <hr/>
                            <div>
                                <button onClick={() => setAmenitiesOpen(!amenitiesOpen)} className="w-full flex justify-between items-center font-semibold text-left">
                                    Amenities {amenitiesOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                                </button>
                                {amenitiesOpen && (
                                    <div className="mt-4 space-y-3 pl-2">
                                        <FilterCheckbox label="24hrs front desk" />
                                        <FilterCheckbox label="Air conditioned" />
                                        <FilterCheckbox label="Balcony/Terrace" />
                                        <FilterCheckbox label="Premium Toiletries" />
                                        <FilterCheckbox label="Iron & Ironing Board" />
                                        <FilterCheckbox label="Wardrobe/Closet" />
                                        <a href="#" className="text-sm text-blue-600 font-semibold hover:underline">+24 more</a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="w-full lg:w-3/4 xl:w-4/5">
                        {/* Property Type Tabs */}
                        <div className="flex items-center border-b border-gray-200">
                            <button className="py-2 px-4 text-sm font-semibold border-b-2 border-blue-500 text-blue-600">Hotels <span className="text-xs text-gray-500 font-normal">257 places</span></button>
                            <button className="py-2 px-4 text-sm font-semibold text-gray-500 hover:text-gray-800">Motels <span className="text-xs text-gray-400 font-normal">51 places</span></button>
                            <button className="py-2 px-4 text-sm font-semibold text-gray-500 hover:text-gray-800">Resorts <span className="text-xs text-gray-400 font-normal">72 places</span></button>
                        </div>

                        {/* Results Info */}
                        <div className="flex flex-col sm:flex-row justify-between items-center my-4 gap-2">
                            <p className="text-sm">Showing 4 of <span className="text-blue-600 font-semibold">257 places</span></p>
                            <div className="flex items-center gap-2">
                                <label htmlFor="sort" className="text-sm font-semibold">Sort by</label>
                                <select id="sort" className="text-sm border border-gray-300 rounded-md p-1.5 bg-white">
                                    <option>Recommended</option>
                                    <option>Price (Low to High)</option>
                                    <option>Price (High to Low)</option>
                                </select>
                            </div>
                        </div>
                        
                        {/* Hotel List */}
                        <div className="space-y-6">
                            {hotelsData.map((hotel, index) => (
                                <HotelCard key={index} hotel={hotel} />
                            ))}
                        </div>

                        {/* Show more button */}
                        <div className="text-center mt-8">
                            <button className="w-full sm:w-auto px-12 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors">
                                Show more results
                            </button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default HotelsPage;
