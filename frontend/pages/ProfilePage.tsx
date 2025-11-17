import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  AtlasIcon, BellIcon, UploadIcon, PencilIcon, PlaneIcon, BedIcon,
  ChevronDownIcon, CalendarIcon, ClockIcon, BuildingIcon, TicketIcon, ChevronRightIcon,
  InfoIcon
} from '../components/icons';

// Create a simple loading spinner since we don't have Loader2
const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

// Create custom icon components for missing icons
const User = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const Mail = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const Phone = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const CreditCard = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const LogOut = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);
import { 
  getUserProfile, 
  updateUserProfile, 
  getUserFlightBookings, 
  getUserHotelBookings,
  uploadProfileImage,
  uploadCoverPhoto,
  UserProfile,
  FlightBooking,
  HotelBooking
} from '../services/userService';

type ProfileTab = 'account' | 'history' | 'payment';
type BookingTab = 'flights' | 'stays';

// Format date to readable string
const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Format just the date part
const formatShortDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: '2-digit'
  });
};

// Format time from date string
const formatTime = (dateString: string) => {
  return new Date(dateString).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

const FlightTicket: React.FC<{ booking: FlightBooking }> = ({ booking }) => {
  const departureTime = new Date(booking.flightDetails.departure.datetime);
  const arrivalTime = new Date(booking.flightDetails.arrival.datetime);
  
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-4">
      <div className="flex items-center gap-4">
        <div className="bg-gray-100 p-2 rounded-lg">
          <img 
            src={`https://logo.clearbit.com/${booking.flightDetails.airline.toLowerCase().replace(/\s+/g, '')}.com`} 
            alt={`${booking.flightDetails.airline} logo`} 
            className="w-8 h-8 object-contain" 
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/32?text=' + booking.flightDetails.airline.charAt(0);
            }}
          />
        </div>
        <div>
          <p className="font-semibold text-gray-800">{booking.flightDetails.departure.airport} ({booking.flightDetails.departure.city})</p>
          <p className="text-lg font-bold text-gray-900">{formatTime(booking.flightDetails.departure.datetime)}</p>
        </div>
        <span className="text-gray-400 mx-2">-</span>
        <div>
          <p className="font-semibold text-gray-800">{booking.flightDetails.arrival.airport} ({booking.flightDetails.arrival.city})</p>
          <p className="text-lg font-bold text-gray-900">{formatTime(booking.flightDetails.arrival.datetime)}</p>
        </div>
      </div>
      <div className="flex-grow grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm w-full">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Date</p>
            <p className="font-medium">{formatShortDate(booking.flightDetails.departure.datetime)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ClockIcon className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Duration</p>
            <p className="font-medium">{Math.floor(booking.flightDetails.duration / 60)}h {booking.flightDetails.duration % 60}m</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <BuildingIcon className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Flight</p>
            <p className="font-medium">{booking.flightDetails.airline} {booking.flightDetails.flightNumber}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <TicketIcon className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Seat</p>
            <p className="font-medium">{booking.seatNumber || 'TBD'}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 w-full lg:w-auto mt-4 lg:mt-0">
        <button className="flex-grow lg:flex-none px-4 py-2 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors text-sm">
          {booking.status === 'cancelled' ? 'View Details' : 'View Boarding Pass'}
        </button>
        <button className="p-2 border rounded-lg text-gray-600 hover:bg-gray-100">
          <ChevronRightIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const StayBookingCard: React.FC<{ booking: HotelBooking }> = ({ booking }) => (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center gap-4 mb-4">
      <div className="flex items-center gap-4 w-full md:w-2/5">
        <img 
          src={booking.hotelDetails.imageUrl || `https://picsum.photos/seed/hotel-${booking._id}/200/200`} 
          alt={booking.hotelDetails.name} 
          className="w-16 h-16 rounded-lg object-cover" 
        />
        <div>
          <h4 className="font-semibold text-gray-800">{booking.hotelDetails.name}</h4>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {booking.hotelDetails.city}, {booking.hotelDetails.country}
          </p>
        </div>
      </div>
      <div className="flex-grow grid grid-cols-2 sm:grid-cols-2 gap-4 text-sm text-gray-700 w-full">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Check-in</p>
            <p className="font-medium">{formatDate(booking.checkIn)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Check-out</p>
            <p className="font-medium">{formatDate(booking.checkOut)}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 w-full md:w-auto mt-4 md:mt-0 ml-auto">
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
          booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
        <button className="w-full md:w-auto px-4 py-2 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors text-sm">
          {booking.status === 'cancelled' ? 'View Details' : 'View E-ticket'}
        </button>
        <button className="p-2 border rounded-lg text-gray-600 hover:bg-gray-100">
          <ChevronRightIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
);


const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ProfileTab>('history');
  const [activeBookingTab, setActiveBookingTab] = useState<BookingTab>('flights');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  // User data state
  const [user, setUser] = useState<UserProfile | null>(null);
  const [flightBookings, setFlightBookings] = useState<FlightBooking[]>([]);
  const [hotelBookings, setHotelBookings] = useState<HotelBooking[]>([]);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  // Fetch user data and bookings
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [profile, flights, hotels] = await Promise.all([
          getUserProfile(),
          getUserFlightBookings(),
          getUserHotelBookings()
        ]);
        
        setUser(profile);
        setFormData({
          name: profile.name,
          email: profile.email,
          phone: profile.phone || '',
          address: profile.address || ''
        });
        setFlightBookings(flights);
        setHotelBookings(hotels);
      } catch (error) {
        console.error('Error fetching profile data:', error);
        toast.error('Failed to load profile data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle profile update
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      setIsSaving(true);
      const updatedUser = await updateUserProfile(formData);
      setUser(updatedUser);
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle profile image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cover') => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    
    try {
      setIsUploading(true);
      let updatedUser;
      
      if (type === 'avatar') {
        const { url } = await uploadProfileImage(file);
        updatedUser = await updateUserProfile({ avatar: url });
      } else {
        const { url } = await uploadCoverPhoto(file);
        updatedUser = await updateUserProfile({ coverPhoto: url });
      }
      
      setUser(updatedUser);
      toast.success('Image uploaded successfully');
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image');
    } finally {
      setIsUploading(false);
      // Reset file input
      e.target.value = '';
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-gray-700">Please log in to view your profile</p>
          <button 
            onClick={() => navigate('/login')}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 min-h-screen p-4">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm">
        <main className="px-4 sm:px-8 pb-8">
          {/* Banner */}
          <section className="relative h-56 sm:h-72 rounded-2xl overflow-hidden mt-4">
            <img 
              src={user.coverPhoto || 'https://picsum.photos/seed/cover/1200/400'} 
              alt="Cover photo" 
              className="w-full h-full object-cover" 
            />
            <label className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm text-gray-700 text-sm font-medium rounded-lg hover:bg-white cursor-pointer">
              {isUploading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <UploadIcon className="w-4 h-4" /> Upload new cover
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'cover')}
                    disabled={isUploading}
                  />
                </>
              )}
            </label>
          </section>

          {/* Profile Info */}
          <div className="relative flex flex-col items-center sm:items-start sm:flex-row -mt-16 sm:-mt-12 px-4">
            <div className="relative group">
              <img
                src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}
                alt={user.name}
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-white shadow-md"
              />
              <label className="absolute bottom-2 right-2 bg-white p-1.5 rounded-full shadow-md text-gray-600 hover:bg-gray-100 cursor-pointer">
                {isUploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <PencilIcon className="w-4 h-4" />
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'avatar')}
                      disabled={isUploading}
                    />
                  </>
                )}
              </label>
            </div>
            <div className="mt-4 sm:mt-16 sm:ml-6 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{user.name}</h1>
              <p className="text-gray-500 flex items-center justify-center sm:justify-start gap-2">
                <Mail className="w-4 h-4" /> {user.email}
              </p>
              {user.phone && (
                <p className="text-gray-500 mt-1 flex items-center justify-center sm:justify-start gap-2">
                  <Phone className="w-4 h-4" /> {user.phone}
                </p>
              )}
            </div>
          </div>

          {/* Main Tabs */}
          <div className="mt-8 border-b border-gray-200">
            <nav className="flex flex-col sm:flex-row -mb-px">
              <button onClick={() => setActiveTab('account')} className={`py-3 px-6 font-medium text-sm sm:text-base ${activeTab === 'account' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>Account</button>
              <button onClick={() => setActiveTab('history')} className={`py-3 px-6 font-medium text-sm sm:text-base ${activeTab === 'history' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>History</button>
              <button onClick={() => setActiveTab('payment')} className={`py-3 px-6 font-medium text-sm sm:text-base ${activeTab === 'payment' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>Payment methods</button>
            </nav>
          </div>
          
          {activeTab === 'account' && (
            <section className="mt-8">
              <form onSubmit={handleSubmit} className="max-w-2xl">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                      <div className="sm:col-span-6">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                          Full Name
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="name"
                            id="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                          Email address
                        </label>
                        <div className="mt-1">
                          <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border bg-gray-100"
                            disabled
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                          Phone
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="phone"
                            id="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                            placeholder="+1 (555) 000-0000"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-6">
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                          Address
                        </label>
                        <div className="mt-1">
                          <textarea
                            id="address"
                            name="address"
                            rows={3}
                            value={formData.address}
                            onChange={handleInputChange}
                            className="block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                            placeholder="Enter your full address"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-wait"
                      >
                        {isSaving ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                          </>
                        ) : 'Save'}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </section>
          )}

          {activeTab === 'history' && (
            <section className="mt-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Tickets/Bookings</h2>
                <button className="flex items-center gap-2 text-sm font-medium text-gray-600">
                  Upcoming <ChevronDownIcon className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex items-center gap-4 border-b border-gray-200">
                <button 
                  onClick={() => setActiveBookingTab('flights')} 
                  className={`flex items-center gap-2 py-3 px-4 font-medium text-sm ${activeBookingTab === 'flights' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <PlaneIcon className="w-5 h-5" /> Flights ({flightBookings.length})
                </button>
                <button 
                  onClick={() => setActiveBookingTab('stays')} 
                  className={`flex items-center gap-2 py-3 px-4 font-medium text-sm ${activeBookingTab === 'stays' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <BedIcon className="w-5 h-5" /> Stays ({hotelBookings.length})
                </button>
              </div>
              
              <div className="mt-6">
                {activeBookingTab === 'flights' ? (
                  flightBookings.length > 0 ? (
                    flightBookings.map((booking) => (
                      <FlightTicket key={booking._id} booking={booking} />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <PlaneIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <h3 className="mt-2 text-sm font-medium text-gray-900">No flight bookings</h3>
                      <p className="mt-1 text-sm text-gray-500">Your upcoming flights will appear here.</p>
                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => navigate('/flights')}
                          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          <PlaneIcon className="-ml-1 mr-2 h-5 w-5" />
                          Book a Flight
                        </button>
                      </div>
                    </div>
                  )
                ) : hotelBookings.length > 0 ? (
                  hotelBookings.map((booking) => (
                    <StayBookingCard key={booking._id} booking={booking} />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <BedIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No hotel bookings</h3>
                    <p className="mt-1 text-sm text-gray-500">Your upcoming stays will appear here.</p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => navigate('/hotels')}
                        className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        <BedIcon className="-ml-1 mr-2 h-5 w-5" />
                        Book a Stay
                      </button>
                    </div>
                  </div>
                )}
              </div>
             </section>
          )}

        </main>
      </div>
    </div>
  );
};

export default ProfilePage;