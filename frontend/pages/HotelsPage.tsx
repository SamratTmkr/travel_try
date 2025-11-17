import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import HotelCard from '../components/HotelCard';
import { searchHotels } from '../services/hotelService';
import { 
  BuildingIcon, 
  CalendarIcon, 
  UserIcon, 
  SearchIcon, 
  ChevronUpIcon, 
  ChevronDownIcon,
  LoadingSpinner,
  FilterListIcon
} from '../components/icons';

// Popular hotel destinations
const POPULAR_DESTINATIONS = [
  { name: 'New York', country: 'USA' },
  { name: 'London', country: 'UK' },
  { name: 'Paris', country: 'France' },
  { name: 'Tokyo', country: 'Japan' },
  { name: 'Sydney', country: 'Australia' },
  { name: 'Dubai', country: 'UAE' },
  { name: 'Singapore', country: 'Singapore' },
  { name: 'Bangkok', country: 'Thailand' },
  { name: 'Istanbul', country: 'Turkey' },
  { name: 'Barcelona', country: 'Spain' },
  { name: 'Rome', country: 'Italy' },
  { name: 'Amsterdam', country: 'Netherlands' },
  { name: 'Berlin', country: 'Germany' },
  { name: 'Madrid', country: 'Spain' },
  { name: 'Los Angeles', country: 'USA' },
  { name: 'San Francisco', country: 'USA' },
  { name: 'Toronto', country: 'Canada' },
  { name: 'Mumbai', country: 'India' },
  { name: 'Bangkok', country: 'Thailand' },
  { name: 'Phuket', country: 'Thailand' }
];


const FilterCheckbox: React.FC<{ 
  label: string; 
  checked?: boolean; 
  onChange?: (checked: boolean) => void;
  count?: number;
}> = ({ label, checked = false, onChange, count }) => (
  <label className="flex items-center justify-between text-sm text-gray-700">
    <div className="flex items-center space-x-2">
      <input 
        type="checkbox" 
        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span>{label}</span>
    </div>
    {count !== undefined && (
      <span className="text-xs text-gray-500">{count}</span>
    )}
  </label>
);

const HotelsPage: React.FC = () => {
  const [hotels, setHotels] = useState([] as any[]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDestinationModal, setShowDestinationModal] = useState(false);
  const [destinationSearch, setDestinationSearch] = useState('');
  const [searchParams, setSearchParams] = useState({
    destination: '',
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    guests: 2,
    rooms: 1,
  });
  const [filters, setFilters] = useState({
    priceRange: [0, 1000] as [number, number],
    rating: 0,
    amenities: [] as string[],
    freeCancellation: false,
    breakfastIncluded: false,
    wifi: false,
    parking: false,
    pool: false,
  });
  const [activeSort, setActiveSort] = useState<'recommended' | 'price_asc' | 'price_desc' | 'rating' | 'distance'>('recommended');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [freebiesOpen, setFreebiesOpen] = useState(true);
  const [amenitiesOpen, setAmenitiesOpen] = useState(true);

  // Filter and sort hotels
  const filteredHotels = React.useMemo(() => {
    let result = [...hotels];
    
    // Apply destination filter
    if (searchParams.destination) {
      const searchTerm = searchParams.destination.toLowerCase();
      result = result.filter(hotel => 
        hotel.city.toLowerCase().includes(searchTerm) || 
        hotel.country.toLowerCase().includes(searchTerm) ||
        hotel.name.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply price filter
    result = result.filter(hotel => 
      hotel.price >= filters.priceRange[0] && 
      hotel.price <= filters.priceRange[1]
    );
    
    // Apply rating filter
    if (filters.rating > 0) {
      result = result.filter(hotel => Math.floor(hotel.rating) === filters.rating);
    }
    
    // Apply other filters
    if (filters.freeCancellation) {
      result = result.filter(hotel => hotel.freeCancellation);
    }
    if (filters.breakfastIncluded) {
      result = result.filter(hotel => hotel.breakfastIncluded);
    }
    if (filters.wifi) {
      result = result.filter(hotel => hotel.wifi);
    }
    if (filters.parking) {
      result = result.filter(hotel => hotel.parking);
    }
    if (filters.pool) {
      result = result.filter(hotel => hotel.pool);
    }
    
    // Apply sorting
    switch (activeSort) {
      case 'price_asc':
        return [...result].sort((a, b) => a.price - b.price);
      case 'price_desc':
        return [...result].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...result].sort((a, b) => b.reviewScore - a.reviewScore);
      case 'distance':
        return [...result].sort((a, b) => a.distanceFromCenter - b.distanceFromCenter);
      default: // recommended
        return result;
    }
  }, [hotels, searchParams, filters, activeSort]);

  // Calculate counts for filter options
  const filterCounts = React.useMemo(() => ({
    wifi: hotels.filter(h => h.wifi).length,
    breakfast: hotels.filter(h => h.breakfastIncluded).length,
    parking: hotels.filter(h => h.parking).length,
    pool: hotels.filter(h => h.pool).length,
    freeCancellation: hotels.filter(h => h.freeCancellation).length,
  }), [hotels]);

  // Fetch initial hotels on mount
  React.useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const results = await searchHotels({
          destination: searchParams.destination,
          checkIn: searchParams.checkIn,
          checkOut: searchParams.checkOut,
          guests: searchParams.guests,
          rooms: searchParams.rooms
        });
        setHotels(results as any[]);
        if (results.length === 0) {
          toast.info('No hotels found for your search. Try different criteria.');
        }
      } catch (err) {
        console.error('Error fetching initial hotels', err);
        toast.error('Failed to load hotels. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const results = await searchHotels({
        destination: searchParams.destination,
        checkIn: searchParams.checkIn,
        checkOut: searchParams.checkOut,
        guests: searchParams.guests,
        rooms: searchParams.rooms
      });
      setHotels(results as any[]);
      if (results.length === 0) {
        toast.info(`No hotels found in ${searchParams.destination || 'this destination'}.`);
      } else {
        toast.success(`Found ${results.length} ${results.length === 1 ? 'hotel' : 'hotels'}!`);
      }
    } catch (err) {
      console.error('Error searching hotels', err);
      toast.error('Failed to search hotels. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  // Destination selector modal component
  const DestinationModal = ({ isOpen, onClose, onSelect }: any) => {
    const filteredDestinations = POPULAR_DESTINATIONS.filter(dest =>
      dest.name.toLowerCase().includes(destinationSearch.toLowerCase()) ||
      dest.country.toLowerCase().includes(destinationSearch.toLowerCase())
    );

    return (
      <div className={`fixed inset-0 z-50 ${isOpen ? 'flex' : 'hidden'} items-center justify-center bg-black/30`}>
        <div className="bg-white rounded-xl shadow-lg w-96 max-h-96 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">Select Destination</h3>
          </div>
          <div className="p-4">
            <input
              type="text"
              placeholder="Search destinations..."
              value={destinationSearch}
              onChange={(e) => setDestinationSearch(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              autoFocus
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredDestinations.length > 0 ? (
              filteredDestinations.map((dest) => (
                <button
                  key={`${dest.name}-${dest.country}`}
                  type="button"
                  onClick={() => {
                    onSelect(dest.name);
                    onClose();
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
                >
                  <p className="font-semibold text-gray-800">{dest.name}</p>
                  <p className="text-xs text-gray-500">{dest.country}</p>
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500">
                <p>No destinations found</p>
              </div>
            )}
          </div>
          <div className="p-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 px-4 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

    return (
  <div className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
    <div className="max-w-screen-xl mx-auto">
      {/* Search Section */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
        <h1 className="text-2xl font-bold mb-6">Find your perfect stay</h1>
        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
              <div className="relative">
                <BuildingIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowDestinationModal(true)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-gray-50 text-left font-medium"
                >
                  <span className={searchParams.destination ? 'text-gray-800' : 'text-gray-500'}>
                    {searchParams.destination || 'Select Destination'}
                  </span>
                </button>
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  value={searchParams.checkIn}
                  onChange={(e) => setSearchParams({...searchParams, checkIn: e.target.value})}
                />
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  value={searchParams.checkOut}
                  min={searchParams.checkIn}
                  onChange={(e) => setSearchParams({...searchParams, checkOut: e.target.value})}
                />
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Guests & Rooms</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  value={`${searchParams.guests} guest${searchParams.guests !== 1 ? 's' : ''}, ${searchParams.rooms} room${searchParams.rooms !== 1 ? 's' : ''}`}
                  onChange={(e) => {
                    // Simple implementation - in a real app, you'd have a proper guest/room selector
                    const guests = e.target.value.includes('guests') 
                      ? parseInt(e.target.value) 
                      : searchParams.guests;
                    const rooms = e.target.value.includes('room') 
                      ? parseInt(e.target.value) 
                      : searchParams.rooms;
                    setSearchParams({...searchParams, guests, rooms});
                  }}
                >
                  <option value="1 guest, 1 room">1 guest, 1 room</option>
                  <option value="2 guests, 1 room">2 guests, 1 room</option>
                  <option value="3 guests, 1 room">3 guests, 1 room</option>
                  <option value="4 guests, 1 room">4 guests, 1 room</option>
                  <option value="2 guests, 2 rooms">2 guests, 2 rooms</option>
                </select>
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <LoadingSpinner className="w-4 h-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <SearchIcon className="w-4 h-4" />
                  Search
                </>
              )}
            </button>
          </div>
        </form>
      </div>
                
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                <aside className="w-full lg:w-1/4 xl:w-1/5">
                  <div className="lg:hidden mb-4">
                    <button 
                      onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                      className="w-full flex items-center justify-between px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm"
                    >
                      <span className="font-medium">Filters</span>
                      <FilterListIcon className="w-5 h-5 text-gray-500" />
                    </button>
                  </div>

                  <div className={`${!isFiltersOpen && 'hidden'} lg:block space-y-6 bg-white p-4 rounded-xl border border-gray-200`}>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
                      <div className="px-2">
                        <div className="flex justify-between text-xs text-gray-500 mb-2">
                          <span>${filters.priceRange[0]}</span>
                          <span>${filters.priceRange[1]}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1000"
                          step="10"
                          value={filters.priceRange[1]}
                          onChange={(e) => {
                            const newValue = parseInt(e.target.value);
                            setFilters({
                              ...filters,
                              priceRange: [filters.priceRange[0], newValue]
                            });
                          }}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Star Rating</h3>
                      <div className="space-y-2">
                        {[5, 4, 3, 2, 1].map((rating) => (
                          <FilterCheckbox
                            key={rating}
                            label={`${rating} Star${rating > 1 ? 's' : ''}`}
                            checked={filters.rating === rating}
                            onChange={(checked) => 
                              setFilters({
                                ...filters,
                                rating: checked ? rating : 0
                              })
                            }
                            count={hotels.filter(h => Math.floor(h.rating) === rating).length}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <button 
                        onClick={() => setFreebiesOpen(!freebiesOpen)} 
                        className="w-full flex justify-between items-center font-semibold text-left"
                      >
                        Freebies {freebiesOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                      </button>
                      {freebiesOpen && (
                        <div className="mt-4 space-y-3 pl-2">
                          <FilterCheckbox 
                            label="Free Cancellation" 
                            checked={filters.freeCancellation}
                            onChange={(checked) => setFilters({...filters, freeCancellation: checked})}
                            count={filterCounts.freeCancellation}
                          />
                          <FilterCheckbox 
                            label="Breakfast Included" 
                            checked={filters.breakfastIncluded}
                            onChange={(checked) => setFilters({...filters, breakfastIncluded: checked})}
                            count={filterCounts.breakfast}
                          />
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <button 
                        onClick={() => setAmenitiesOpen(!amenitiesOpen)} 
                        className="w-full flex justify-between items-center font-semibold text-left"
                      >
                        Amenities {amenitiesOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                      </button>
                      {amenitiesOpen && (
                        <div className="mt-4 space-y-3 pl-2">
                          <FilterCheckbox 
                            label="Free WiFi" 
                            checked={filters.wifi}
                            onChange={(checked) => setFilters({...filters, wifi: checked})}
                            count={filterCounts.wifi}
                          />
                          <FilterCheckbox 
                            label="Parking" 
                            checked={filters.parking}
                            onChange={(checked) => setFilters({...filters, parking: checked})}
                            count={filterCounts.parking}
                          />
                          <FilterCheckbox 
                            label="Swimming Pool" 
                            checked={filters.pool}
                            onChange={(checked) => setFilters({...filters, pool: checked})}
                            count={filterCounts.pool}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </aside>

                    {/* Main Content */}
                    <main className="w-full lg:w-3/4 xl:w-4/5">
                      {/* Results Header */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                        <div>
                          <h2 className="text-2xl font-bold text-gray-900">Hotels in {searchParams.destination || 'your destination'}</h2>
                          <p className="text-sm text-gray-500 mt-1">
                            {filteredHotels.length} {filteredHotels.length === 1 ? 'property' : 'properties'} found
                            {searchParams.checkIn && searchParams.checkOut && (
                              <span> • {new Date(searchParams.checkIn).toLocaleDateString()} - {new Date(searchParams.checkOut).toLocaleDateString()}</span>
                            )}
                          </p>
                        </div>
                        
                        <div className="mt-3 sm:mt-0">
                          <label htmlFor="sort" className="text-sm font-medium text-gray-700 mr-2">Sort by:</label>
                          <select 
                            id="sort" 
                            className="text-sm border border-gray-300 rounded-md py-2 pl-3 pr-8 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={activeSort}
                            onChange={(e) => setActiveSort(e.target.value as any)}
                          >
                            <option value="recommended">Recommended</option>
                            <option value="price_asc">Price (Low to High)</option>
                            <option value="price_desc">Price (High to Low)</option>
                            <option value="rating">Top Rated</option>
                            <option value="distance">Distance from center</option>
                          </select>
                        </div>
                      </div>
                      
                      {/* Hotel List */}
                      <div className="space-y-6">
                        {isLoading ? (
                          <div className="flex justify-center items-center h-64">
                            <LoadingSpinner className="w-12 h-12 text-blue-500 animate-spin" />
                          </div>
                        ) : filteredHotels.length > 0 ? (
                          filteredHotels.map((hotel) => (
                            <HotelCard 
                              key={hotel.id} 
                              hotel={hotel} 
                              onSelect={() => {
                                // Navigate to hotel details page
                                console.log('Selected hotel:', hotel.id);
                              }}
                            />
                          ))
                        ) : (
                          <div className="text-center py-12">
                            <h3 className="text-lg font-medium text-gray-900">No hotels found</h3>
                            <p className="mt-2 text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
                          </div>
                        )}
                      </div>

                      {/* Show more button (hidden if no more results) */}
                      {filteredHotels.length > 0 && (
                        <div className="text-center mt-8">
                          <button 
                            className="w-full sm:w-auto px-8 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
                            onClick={() => {
                              // In a real app, this would load more results
                              console.log('Load more results');
                            }}
                          >
                            Show more results
                          </button>
                        </div>
                      )}
                    </main>
                </div>
            </div>

            {/* Destination Modal */}
            <DestinationModal
              isOpen={showDestinationModal}
              onClose={() => {
                setShowDestinationModal(false);
                setDestinationSearch('');
              }}
              onSelect={(destination: string) => setSearchParams(prev => ({ ...prev, destination }))}
            />
        </div>
    );
};

export default HotelsPage;

