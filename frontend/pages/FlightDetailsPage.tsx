import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeftIcon, 
  LocationIcon, 
  BuildingIcon, 
  FacebookIcon, 
  GoogleIcon, 
  AppleIcon, 
  MessageIcon,
  StarIcon,
  ClockIcon,
  PlaneIcon,
  CalendarIcon
} from '../components/icons';
import { useAuth } from '../contexts/AuthContext';
import { getFlightById, Flight } from '../services/flightService';

const FlightDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('full');

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        if (!id) {
          setError('No flight ID provided');
          setLoading(false);
          return;
        }
        
        const flightData = await getFlightById(id);
        setFlight(flightData);
        setError(null);
      } catch (err) {
        console.error('Error fetching flight:', err);
        setError('Failed to load flight details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchFlight();
  }, [id]);

  const handleBookNow = () => {
    if (!user) {
      setShowLogin(true);
      return;
    }
    // Navigate to booking page with flight data
    navigate('/book-flight', { state: { flight } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !flight) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-500 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error || 'Flight not found'}</p>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm text-gray-500 mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="text-blue-500 hover:underline flex items-center"
          >
            <ChevronLeftIcon className="h-4 w-4 mr-1" />
            Back to Flights
          </button>
          <span className="mx-2">/</span>
          <span className="text-gray-700 font-medium">Flight Details</span>
        </nav>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Flight Summary Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {flight.departure.city} to {flight.arrival.city}
                    </h1>
                    <p className="text-gray-500">
                      {new Date(flight.departure.time).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600">
                      ${flight.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500">per passenger</p>
                  </div>
                </div>

                {/* Flight Itinerary */}
                <div className="space-y-6">
                  {/* Outbound Flight */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-gray-800">Outbound Flight</h3>
                      <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {flight.duration}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold">
                          {new Date(flight.departure.time).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                        <p className="text-sm text-gray-500">{flight.departure.airport}</p>
                      </div>
                      
                      <div className="flex-1 px-4">
                        <div className="relative">
                          <div className="h-px bg-gray-300 w-full absolute top-1/2"></div>
                          <div className="absolute -top-2 left-0 w-3 h-3 rounded-full bg-blue-500"></div>
                          <div className="absolute -top-2 right-0 w-3 h-3 rounded-full bg-blue-500"></div>
                          <PlaneIcon className="w-5 h-5 absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-500" />
                        </div>
                        <p className="text-xs text-center mt-2 text-gray-500">{flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}</p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-lg font-bold">
                          {new Date(flight.arrival.time).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                        <p className="text-sm text-gray-500">{flight.arrival.airport}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <img 
                            src={flight.airlineLogo || `https://via.placeholder.com/100x40?text=${flight.airline}`} 
                            alt={flight.airline}
                            className="h-8 mr-3"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://via.placeholder.com/100x40?text=${flight.airline}`;
                            }}
                          />
                          <span className="text-sm font-medium">{flight.airline} {flight.flightNumber}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <ClockIcon className="w-4 h-4 mr-1" />
                          <span>{flight.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Flight Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Flight Details</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Departure</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">
                            {flight.departure.city} ({flight.departure.airport})
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(flight.departure.time).toLocaleString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            {flight.airline} {flight.flightNumber}
                          </p>
                          <p className="text-sm text-gray-500">
                            {flight.aircraft || 'Boeing 737-800'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Arrival</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">
                            {flight.arrival.city} ({flight.arrival.airport})
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(flight.arrival.time).toLocaleString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">
                            {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                          </p>
                          <p className="text-sm text-gray-500">
                            {flight.duration} total travel time
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Options</h2>
                <div className="space-y-4">
                  <label 
                    className={`flex justify-between items-center p-4 rounded-lg border cursor-pointer transition-all ${
                      paymentMethod === 'full' ? 'bg-blue-50 border-blue-500' : 'border-gray-200'
                    }`}
                    onClick={() => setPaymentMethod('full')}
                  >
                    <div>
                      <h3 className="font-bold text-gray-800">Pay in full</h3>
                      <p className="text-sm text-gray-500">Pay the total and you are all set</p>
                    </div>
                    <div className="relative">
                      <input 
                        type="radio" 
                        name="payment-option" 
                        className="hidden" 
                        checked={paymentMethod === 'full'}
                        onChange={() => {}}
                      />
                      <span className={`w-5 h-5 border rounded-full flex items-center justify-center ${
                        paymentMethod === 'full' ? 'border-blue-500 bg-blue-500' : 'border-gray-400'
                      }`}>
                        {paymentMethod === 'full' && (
                          <span className="w-2 h-2 bg-white rounded-full"></span>
                        )}
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 mt-8 lg:mt-0">
            <div className="sticky top-6 space-y-6">
              {/* Booking Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h2>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Fare</span>
                      <span>${(flight.price * 0.8).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Taxes & Fees</span>
                      <span>${(flight.price * 0.15).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service Fee</span>
                      <span>${(flight.price * 0.05).toFixed(2)}</span>
                    </div>
                    
                    <div className="border-t border-gray-200 my-2"></div>
                    
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>${flight.price.toFixed(2)}</span>
                    </div>
                    
                    <button
                      onClick={handleBookNow}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
                    >
                      {user ? 'Book Now' : 'Sign in to Book'}
                    </button>
                    
                    <p className="text-xs text-center text-gray-500 mt-2">
                      Free cancellation up to 24 hours before departure
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Need Help? */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-800 mb-2">Need Help?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Our customer service team is available 24/7 to assist you with any questions.
                </p>
                <button className="text-blue-600 font-medium text-sm hover:underline">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetailsPage;
