import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import FlightCard from '../components/FlightCard';
import { SearchIcon, SwapIcon, ChevronUpIcon, ChevronDownIcon, LoadingSpinner } from '../components/icons';
import { searchFlights, FlightLeg } from '../services/flightService';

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


interface FilterCheckboxProps {
    label: string;
    checked?: boolean;
    onChange?: () => void;
}

const FilterCheckbox: React.FC<FilterCheckboxProps> = ({ label, checked = false, onChange }) => (
  <label className="flex items-center space-x-2 text-sm text-gray-700">
    <input 
        type="checkbox" 
        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        checked={checked}
        onChange={onChange}
    />
    <span>{label}</span>
  </label>
);

interface SortTabProps {
    title: string;
    price: number;
    duration: string;
    isActive: boolean;
    onClick: () => void;
}

const SortTab: React.FC<SortTabProps> = ({ title, price, duration, isActive, onClick }) => (
    <button onClick={onClick} className={`text-left p-3 rounded-lg border-2 ${isActive ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:bg-gray-100'}`}>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">${price} &middot; {duration}</p>
    </button>
)

interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  cabinClass: string;
  tripType: 'one-way' | 'round-trip' | 'multi-city';
}

const FlightsPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // State for search form
    const [searchParams, setSearchParams] = useState<SearchParams>({
        origin: '',
        destination: '',
        departureDate: new Date().toISOString().split('T')[0],
        returnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        passengers: 1,
        cabinClass: 'economy',
        tripType: 'round-trip'
    });

    // State for modals
    // Removed: modals now replaced with dropdowns

    // State for flights data
    const [flights, setFlights] = useState<FlightLeg[]>([]);
    const [filteredFlights, setFilteredFlights] = useState<FlightLeg[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    // Compute available departure and arrival cities from flights
    const availableDepartureCities = React.useMemo(() => {
        const cities = new Map<string, { name: string; code: string; country: string }>();
        flights.forEach(flight => {
            const key = flight.departure.city;
            if (!cities.has(key)) {
                cities.set(key, {
                    name: flight.departure.city,
                    code: flight.departure.airport,
                    country: flight.departure.country
                });
            }
        });
        return Array.from(cities.values()).sort((a, b) => a.name.localeCompare(b.name));
    }, [flights]);

    const availableArrivalCities = React.useMemo(() => {
        const cities = new Map<string, { name: string; code: string; country: string }>();
        flights.forEach(flight => {
            const key = flight.arrival.city;
            if (!cities.has(key)) {
                cities.set(key, {
                    name: flight.arrival.city,
                    code: flight.arrival.airport,
                    country: flight.arrival.country
                });
            }
        });
        return Array.from(cities.values()).sort((a, b) => a.name.localeCompare(b.name));
    }, [flights]);
    
    // UI state
    const [airlinesOpen, setAirlinesOpen] = useState(true);
    const [tripOpen, setTripOpen] = useState(true);
    const [activeSort, setActiveSort] = useState('best');
    const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
    
    // Load flights on component mount and when search params change
    useEffect(() => {
        const searchFlightsData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const results = await searchFlights({
                    origin: searchParams.origin,
                    destination: searchParams.destination,
                    departureDate: searchParams.departureDate,
                    returnDate: searchParams.returnDate,
                    passengers: searchParams.passengers,
                    cabinClass: searchParams.cabinClass,
                    tripType: searchParams.tripType
                });
                setFlights(results);
                setFilteredFlights(results);
            } catch (err) {
                setError('Failed to load flights. Please try again later.');
                console.error('Error fetching flights:', err);
            } finally {
                setIsLoading(false);
            }
        };

        searchFlightsData();
    }, [searchParams]);

    // Handle search form submission
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Show toast feedback on explicit search
        if (filteredFlights.length === 0) {
            toast.info('No flights found. Try different criteria.');
        } else {
            toast.success(`Found ${filteredFlights.length} ${filteredFlights.length === 1 ? 'flight' : 'flights'}!`);
        }
    };

    // Handle sorting
    const handleSort = (type: string) => {
        setActiveSort(type);
        let sortedFlights = [...filteredFlights];
        
        switch (type) {
            case 'cheapest':
                sortedFlights.sort((a, b) => a.price - b.price);
                break;
            case 'quickest':
                // Sort by duration (you'll need to parse the duration string)
                sortedFlights.sort((a, b) => {
                    const durationA = parseInt(a.duration.replace(/[^0-9]/g, ''));
                    const durationB = parseInt(b.duration.replace(/[^0-9]/g, ''));
                    return durationA - durationB;
                });
                break;
            case 'best':
            default:
                // Default sorting (e.g., by departure time or best match)
                sortedFlights.sort((a, b) => a.departure.time.localeCompare(b.departure.time));
        }
        
        setFilteredFlights(sortedFlights);
    };

    // Handle airline filter
    const toggleAirline = (airline: string) => {
        setSelectedAirlines(prev => 
            prev.includes(airline)
                ? prev.filter(a => a !== airline)
                : [...prev, airline]
        );
    };

    // Apply filters
    useEffect(() => {
        let result = [...flights];
        
        // Apply airline filter
        if (selectedAirlines.length > 0) {
            result = result.filter(flight => 
                selectedAirlines.includes(flight.airline)
            );
        }
        
        // Apply price range filter
        result = result.filter(flight => 
            flight.price >= priceRange[0] && flight.price <= priceRange[1]
        );
        
        setFilteredFlights(result);
    }, [flights, selectedAirlines, priceRange]);

    // City selector modal component

    return (
        <div className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-screen-xl mx-auto">
                 {/* Search Section */}
                <form onSubmit={handleSearch} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                        <div className="lg:col-span-3">
                            <label className="text-xs text-gray-500 block mb-1">From - To</label>
                            <div className="relative">
                                <div className="flex flex-col sm:flex-row gap-2">
                                    <div className="flex-1 flex gap-1 sm:gap-2">
                                        <select 
                                            value={searchParams.origin}
                                            onChange={(e) => setSearchParams(prev => ({
                                                ...prev,
                                                origin: e.target.value
                                            }))}
                                            className="flex-1 min-w-0 p-2 border border-gray-300 rounded-md sm:rounded-r-none focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-gray-50 text-gray-800 text-sm sm:text-base"
                                        >
                                            <option value="">From</option>
                                            {availableDepartureCities.map(city => (
                                                <option key={city.code} value={city.name}>
                                                    {city.name} ({city.code})
                                                </option>
                                            ))}
                                        </select>
                                        <button 
                                            type="button"
                                            onClick={() => {
                                                setSearchParams(prev => ({
                                                    ...prev,
                                                    origin: prev.destination,
                                                    destination: prev.origin
                                                }));
                                            }}
                                            className="hidden sm:flex items-center justify-center p-2 border border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-none"
                                            aria-label="Swap origin and destination"
                                        >
                                            <SwapIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                                        </button>
                                        <select 
                                            value={searchParams.destination}
                                            onChange={(e) => setSearchParams(prev => ({
                                                ...prev,
                                                destination: e.target.value
                                            }))}
                                            className="flex-1 min-w-0 p-2 border border-gray-300 rounded-md sm:rounded-l-none focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-gray-50 text-gray-800 text-sm sm:text-base"
                                        >
                                            <option value="">To</option>
                                            {availableArrivalCities.map(city => (
                                                <option key={city.code} value={city.name}>
                                                    {city.name} ({city.code})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <button 
                                        type="button"
                                        onClick={() => {
                                            setSearchParams(prev => ({
                                                ...prev,
                                                origin: prev.destination,
                                                destination: prev.origin
                                            }));
                                        }}
                                        className="sm:hidden flex items-center justify-center p-2 border border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-md w-full"
                                    >
                                        <SwapIcon className="w-4 h-4 mr-2 text-gray-500" />
                                        <span>Swap</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-2">
                            <label className="text-xs text-gray-500 block mb-1">Trip</label>
                            <div className="relative">
                                <select 
                                    value={searchParams.tripType}
                                    onChange={(e) => setSearchParams(prev => ({
                                        ...prev,
                                        tripType: e.target.value as 'one-way' | 'round-trip' | 'multi-city'
                                    }))}
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-gray-50 text-gray-800 text-sm sm:text-base"
                                >
                                    <option value="one-way">One Way</option>
                                    <option value="round-trip">Round Trip</option>
                                    <option value="multi-city">Multi-city</option>
                                </select>
                            </div>
                        </div>
                        <div className="lg:col-span-2">
                            <label className="text-xs text-gray-500 block mb-1">Departure</label>
                            <input
                                type="date"
                                value={searchParams.departureDate}
                                onChange={(e) => setSearchParams(prev => ({
                                    ...prev,
                                    departureDate: e.target.value
                                }))}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-gray-50 text-gray-800 text-sm sm:text-base"
                            />
                        </div>
                        {searchParams.tripType !== 'one-way' && (
                            <div className="lg:col-span-2">
                                <label className="text-xs text-gray-500 block mb-1">Return</label>
                                <input 
                                    type="date" 
                                    value={searchParams.returnDate}
                                    min={searchParams.departureDate}
                                    onChange={(e) => setSearchParams(prev => ({
                                        ...prev,
                                        returnDate: e.target.value
                                    }))}
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-gray-50 text-gray-800 text-sm sm:text-base"
                                />
                            </div>
                        )}
                        <div className="lg:col-span-3">
                            <label className="text-xs text-gray-500">Passenger - Class</label>
                            <select 
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                value={`${searchParams.passengers} Passenger${searchParams.passengers > 1 ? 's' : ''}, ${searchParams.cabinClass}`}
                                onChange={(e) => {
                                    // This is a simplified version - in a real app, you'd have a modal for this
                                    const [passengers] = e.target.value.split(' ');
                                    setSearchParams(prev => ({
                                        ...prev,
                                        passengers: parseInt(passengers, 10) || 1
                                    }));
                                }}
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                                    <option key={num} value={`${num} ${num === 1 ? 'Passenger' : 'Passengers'}, ${searchParams.cabinClass}`}>
                                        {num} {num === 1 ? 'Passenger' : 'Passengers'}, {searchParams.cabinClass}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="lg:col-span-1">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full px-5 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-all duration-200 flex items-center justify-center gap-2 text-base font-medium
                                    ${isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-lg transform hover:-translate-y-0.5'}
                                    sm:py-3.5 sm:text-base lg:w-auto lg:px-6`}
                            >
                                {isLoading ? (
                                    <>
                                        <LoadingSpinner className="w-5 h-5 animate-spin" />
                                        <span>Searching...</span>
                                    </>
                                ) : (
                                    <>
                                        <SearchIcon className="w-5 h-5 sm:w-5 sm:h-5" />
                                        <span className="whitespace-nowrap">Search Flights</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </form>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Mobile Filters Button */}
                    <div className="lg:hidden">
                        <button 
                            className="w-full flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm mb-4"
                            onClick={() => document.getElementById('filters-sidebar')?.classList.toggle('hidden')}
                        >
                            <span className="font-medium">Filters</span>
                            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                        </button>
                    </div>

                    {/* Filters */}
                    <aside id="filters-sidebar" className="hidden lg:block w-full lg:w-1/4 xl:w-1/5">
                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm lg:sticky lg:top-4">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-semibold text-lg">Filters</h3>
                                <button 
                                    className="lg:hidden text-blue-500 text-sm"
                                    onClick={() => document.getElementById('filters-sidebar')?.classList.add('hidden')}
                                >
                                    Close
                                </button>
                            </div>
                            
                            {/* Price Range */}
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="font-medium">Price Range</h4>
                                    <span className="text-sm text-gray-500">${priceRange[0]} - ${priceRange[1]}</span>
                                </div>
                                <div className="px-2">
                                    <input
                                        type="range"
                                        min="0"
                                        max="5000"
                                        step="100"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                        className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                                    />
                                </div>
                            </div>

                            {/* Airlines */}
                            <div className="mb-6">
                                <button 
                                    className="flex items-center justify-between w-full text-left"
                                    onClick={() => setAirlinesOpen(!airlinesOpen)}
                                    aria-expanded={airlinesOpen}
                                    aria-controls="airlines-filters"
                                >
                                    <h4 className="font-medium">Airlines</h4>
                                    {airlinesOpen ? (
                                        <ChevronUpIcon className="w-5 h-5 text-gray-500" />
                                    ) : (
                                        <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                                    )}
                                </button>
                                
                                <div id="airlines-filters" className={airlinesOpen ? 'block' : 'hidden'}>
                                    <div className="mt-3 space-y-2">
                                        {Array.from(new Set(flights.map(f => f.airline))).map(airline => (
                                            <FilterCheckbox
                                                key={airline}
                                                label={airline}
                                                checked={selectedAirlines.includes(airline)}
                                                onChange={() => toggleAirline(airline)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Trip Type */}
                            <div>
                                <button 
                                    className="flex items-center justify-between w-full text-left"
                                    onClick={() => setTripOpen(!tripOpen)}
                                    aria-expanded={tripOpen}
                                    aria-controls="trip-filters"
                                >
                                    <h4 className="font-medium">Trip Type</h4>
                                    {tripOpen ? (
                                        <ChevronUpIcon className="w-5 h-5 text-gray-500" />
                                    ) : (
                                        <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                                    )}
                                </button>
                                
                                <div id="trip-filters" className={tripOpen ? 'block' : 'hidden'}>
                                    <div className="mt-3 space-y-2">
                                        <FilterCheckbox label="Non-stop" />
                                        <FilterCheckbox label="1 Stop" />
                                        <FilterCheckbox label="2+ Stops" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Sort Tabs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                            <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <SortTab 
                                    title="Best Value" 
                                    price={flights.length > 0 ? Math.min(...flights.map(f => f.price)) : 0} 
                                    duration="2h 28m" 
                                    isActive={activeSort === 'best'} 
                                    onClick={() => handleSort('best')} 
                                />
                                <SortTab 
                                    title="Cheapest" 
                                    price={flights.length > 0 ? Math.min(...flights.map(f => f.price)) : 0} 
                                    duration="2h 28m" 
                                    isActive={activeSort === 'cheapest'} 
                                    onClick={() => handleSort('cheapest')} 
                                />
                                <SortTab 
                                    title="Quickest" 
                                    price={flights.length > 0 ? Math.min(...flights.map(f => f.price)) : 0} 
                                    duration="2h 28m" 
                                    isActive={activeSort === 'quickest'} 
                                    onClick={() => handleSort('quickest')} 
                                />
                            </div>
                            <div className="hidden sm:flex items-center p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                                <p className="text-sm font-semibold text-blue-700 text-center w-full">
                                    {filteredFlights.length} {filteredFlights.length === 1 ? 'Flight' : 'Flights'} Found
                                </p>
                            </div>
                        </div>
                        
                        {/* Results Info */}
                        <div className="flex flex-col sm:flex-row justify-between items-center my-4 gap-3">
                            <p className="text-sm text-center sm:text-left">
                                Showing <span className="font-semibold">{filteredFlights.length}</span> of{' '}
                                <span className="font-semibold">{flights.length} {flights.length === 1 ? 'flight' : 'flights'}</span>
                                {selectedAirlines.length > 0 && (
                                    <span className="text-gray-600"> • Filtered by {selectedAirlines.join(', ')}</span>
                                )}
                            </p>
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <label htmlFor="sort" className="text-sm font-medium text-gray-700 whitespace-nowrap">Sort by</label>
                                <select 
                                    id="sort" 
                                    className="w-full sm:w-auto text-sm border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={activeSort}
                                    onChange={(e) => handleSort(e.target.value)}
                                >
                                    <option value="best">Best Match</option>
                                    <option value="cheapest">Price (Low to High)</option>
                                    <option value="quickest">Duration (Shortest)</option>
                                </select>
                            </div>
                        </div>
                        
                        {/* Flight List */}
                        {isLoading ? (
                            <div className="flex justify-center items-center py-12">
                                <div className="flex flex-col items-center gap-2">
                                    <LoadingSpinner className="w-12 h-12 text-blue-500 animate-spin" />
                                    <p className="text-gray-500">Searching for flights...</p>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
                                <p>{error}</p>
                                <button 
                                    onClick={() => window.location.reload()}
                                    className="mt-2 text-sm text-red-700 hover:underline"
                                >
                                    Try again
                                </button>
                            </div>
                        ) : filteredFlights.length === 0 ? (
                            <div className="text-center py-12">
                                <h3 className="text-lg font-medium text-gray-900">No flights found</h3>
                                <p className="mt-1 text-gray-500">Try adjusting your search or filters</p>
                                <button 
                                    onClick={() => {
                                        // Reset filters
                                        setSelectedAirlines([]);
                                        setPriceRange([0, 5000]);
                                    }}
                                    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredFlights.map((flight) => (
                                    <FlightCard 
                                        key={flight.id} 
                                        flight={flight} 
                                        onSelect={() => {
                                            // Navigate to flight details or booking page
                                            navigate(`/flights/${flight.id}`, { state: { flight } });
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default FlightsPage;
