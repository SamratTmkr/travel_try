import React, { useState } from 'react';
import FlightCard from '../components/FlightCard';
import { SearchIcon, SwapIcon, ChevronUpIcon, ChevronDownIcon, FilterListIcon } from '../components/icons';

const flightDeals = [
  {
    airline: 'Emirated',
    logoUrl: 'https://companieslogo.com/img/orig/EK.D.DU-b3378d38.png?t=1635325992',
    rating: 4.2,
    reviews: 54,
    departure: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Emirates', route: 'EWR-BNA' },
    return: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Emirates', route: 'EWR-BNA' },
    price: 104,
  },
  {
    airline: 'Flydubai',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Flydubai_logo.svg/2560px-Flydubai_logo.svg.png',
    rating: 4.2,
    reviews: 54,
    departure: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Flydubai', route: 'EWR-BNA' },
    return: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Flydubai', route: 'EWR-BNA' },
    price: 104,
  },
  {
    airline: 'Qatar Airways',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Qatar_Airways_Logo.svg/1200px-Qatar_Airways_Logo.svg.png',
    rating: 4.2,
    reviews: 54,
    departure: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Qatar Airways', route: 'EWR-BNA' },
    return: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Qatar Airways', route: 'EWR-BNA' },
    price: 104,
  },
    {
    airline: 'Etihad Airways',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Etihad_Airways_Logo.svg/1200px-Etihad_Airways_Logo.svg.png',
    rating: 4.2,
    reviews: 54,
    departure: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Etihad', route: 'EWR-BNA' },
    return: { time: '12:00 pm - 01:28 pm', duration: '2h 28m', stop: 'non stop', airline: 'Etihad', route: 'EWR-BNA' },
    price: 104,
  },
];


const FilterCheckbox: React.FC<{ label: string }> = ({ label }) => (
  <label className="flex items-center space-x-2 text-sm text-gray-700">
    <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
    <span>{label}</span>
  </label>
);

const SortTab: React.FC<{ title: string; price: number; duration: string; isActive: boolean; onClick: () => void; }> = ({ title, price, duration, isActive, onClick }) => (
    <button onClick={onClick} className={`text-left p-3 rounded-lg border-2 ${isActive ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:bg-gray-100'}`}>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">${price} &middot; {duration}</p>
    </button>
)

const FlightsPage: React.FC = () => {
    const [airlinesOpen, setAirlinesOpen] = useState(true);
    const [tripOpen, setTripOpen] = useState(true);
    const [activeSort, setActiveSort] = useState('best');
    
    return (
        <div className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-screen-xl mx-auto">
                 {/* Search Section */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                        <div className="lg:col-span-3">
                            <label className="text-xs text-gray-500">From - To</label>
                            <div className="relative">
                                <input type="text" defaultValue="Kathmandu-New York" className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500" />
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500">
                                    <SwapIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div className="lg:col-span-2">
                            <label className="text-xs text-gray-500">Trip</label>
                            <select className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500 bg-white">
                                <option>Two way</option>
                                <option>One way</option>
                            </select>
                        </div>
                        <div className="lg:col-span-3">
                            <label className="text-xs text-gray-500">Depart - Return</label>
                            <input type="text" defaultValue="07 March 25 - 13 March 25" className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div className="lg:col-span-3">
                            <label className="text-xs text-gray-500">Passenger - Class</label>
                            <input type="text" defaultValue="1 Passenger, Economy" className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <button className="p-3 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                            <SearchIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <aside className="w-full lg:w-1/4 xl:w-1/5">
                        <h2 className="text-xl font-bold mb-4">Filters</h2>
                        <div className="space-y-6 bg-white p-4 rounded-xl border border-gray-200">
                            <div>
                                <button onClick={() => setAirlinesOpen(!airlinesOpen)} className="w-full flex justify-between items-center font-semibold text-left">
                                    Airlines {airlinesOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                                </button>
                                {airlinesOpen && (
                                    <div className="mt-4 space-y-3 pl-2">
                                        <FilterCheckbox label="Emirated" />
                                        <FilterCheckbox label="Fly Dubai" />
                                        <FilterCheckbox label="Qatar" />
                                        <FilterCheckbox label="Etihad" />
                                    </div>
                                )}
                            </div>
                            <hr />
                            <div>
                                <button onClick={() => setTripOpen(!tripOpen)} className="w-full flex justify-between items-center font-semibold text-left">
                                    Trip {tripOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                                </button>
                                {tripOpen && (
                                    <div className="mt-4 space-y-3 pl-2">
                                        <FilterCheckbox label="One way" />
                                        <FilterCheckbox label="Two way" />
                                        <FilterCheckbox label="Multi Cities" />
                                        <FilterCheckbox label="Mountain" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="w-full lg:w-3/4 xl:w-4/5">
                         {/* Sorting Tabs */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-2 rounded-xl border border-gray-200">
                           <SortTab title="Cheapest" price={99} duration="2h 18m" isActive={activeSort === 'cheapest'} onClick={() => setActiveSort('cheapest')} />
                           <SortTab title="Best" price={99} duration="2h 18m" isActive={activeSort === 'best'} onClick={() => setActiveSort('best')} />
                           <SortTab title="Quickest" price={99} duration="2h 18m" isActive={activeSort === 'quickest'} onClick={() => setActiveSort('quickest')} />
                            <button className="flex items-center justify-center gap-2 text-gray-600 p-3 rounded-lg hover:bg-gray-100">
                                <FilterListIcon className="w-5 h-5" />
                                <span className="font-semibold">Other sort</span>
                            </button>
                        </div>
                        
                        {/* Results Info */}
                        <div className="flex flex-col sm:flex-row justify-between items-center my-4 gap-2">
                            <p className="text-sm">Showing 4 of <span className="text-red-500 font-semibold">257 places</span></p>
                            <div className="flex items-center gap-2">
                                <label htmlFor="sort" className="text-sm font-semibold">Sort by</label>
                                <select id="sort" className="text-sm border border-gray-300 rounded-md p-1.5 bg-white">
                                    <option>Recommended</option>
                                    <option>Price (Low to High)</option>
                                    <option>Price (High to Low)</option>
                                </select>
                            </div>
                        </div>
                        
                        {/* Flight List */}
                        <div className="space-y-4">
                            {flightDeals.map((deal, index) => (
                                <FlightCard key={index} deal={deal} />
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

export default FlightsPage;
