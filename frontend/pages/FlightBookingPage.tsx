import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ChevronRightIcon, 
  LocationIcon as LocationPinIcon, 
  BuildingIcon, 
  FacebookIcon, 
  GoogleIcon, 
  AppleIcon, 
  MessageIcon as MailIcon, 
  StarIcon 
} from '../components/icons';
import { useAuth } from '../contexts/AuthContext';

const Breadcrumbs: React.FC<{ from: string; to: string; date: string }> = ({ from, to, date }) => (
  <nav className="flex items-center flex-wrap text-sm text-gray-500 mb-8">
    <span className="text-red-500">{from}</span>
    <ChevronRightIcon className="h-4 w-4 mx-1" />
    <span className="text-red-500">{to}</span>
    <ChevronRightIcon className="h-4 w-4 mx-1" />
    <span className="truncate">{date}</span>
  </nav>
);

const FlightDetails: React.FC<{ flight: any }> = ({ flight }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <div className="flex flex-col sm:flex-row justify-between items-start mb-6">
      <h1 className="text-2xl font-bold text-gray-800 max-w-sm">
        {flight.airline} - {flight.departure.route}
      </h1>
      <div className="text-left sm:text-right flex-shrink-0 mt-4 sm:mt-0">
        <span className="text-2xl font-bold text-red-500">${flight.price}</span>
        <span className="text-gray-500">/person</span>
      </div>
    </div>

    <div className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-700 mb-3">Outbound Flight</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-gray-800">{flight.departure.time}</p>
            <p className="text-sm text-gray-500">{flight.departure.date}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500">{flight.departure.duration}</p>
            <div className="w-20 h-px bg-gray-300 my-2"></div>
            <p className="text-xs text-gray-500">{flight.departure.stop}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-gray-800">{flight.departure.arrivalTime}</p>
            <p className="text-sm text-gray-500">{flight.departure.arrivalDate}</p>
          </div>
        </div>
      </div>

      {flight.return && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-700 mb-3">Return Flight</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-gray-800">{flight.return.time}</p>
              <p className="text-sm text-gray-500">{flight.return.date}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500">{flight.return.duration}</p>
              <div className="w-20 h-px bg-gray-300 my-2"></div>
              <p className="text-xs text-gray-500">{flight.return.stop}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-800">{flight.return.arrivalTime}</p>
              <p className="text-sm text-gray-500">{flight.return.arrivalDate}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);

const PaymentOptions: React.FC<{ onSelect: (method: string) => void }> = ({ onSelect }) => {
  const [paymentMethod, setPaymentMethod] = useState('full');

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 mt-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Method</h2>
      
      <label 
        htmlFor="pay-full" 
        className={`flex justify-between items-center p-4 rounded-lg border cursor-pointer transition-all ${paymentMethod === 'full' ? 'bg-blue-50 border-blue-500' : 'border-gray-200'}`}
        onClick={() => {
          setPaymentMethod('full');
          onSelect('full');
        }}
      >
        <div>
          <h3 className="font-bold text-gray-800">Pay in full</h3>
          <p className="text-sm text-gray-500">Pay the total and you are all set</p>
        </div>
        <div className="relative">
          <input type="radio" id="pay-full" name="payment-option" value="full" checked={paymentMethod === 'full'} className="hidden" onChange={() => {}}/>
          <span className={`w-5 h-5 border rounded-full flex items-center justify-center transition-all ${paymentMethod === 'full' ? 'border-blue-500 bg-blue-500' : 'border-gray-400'}`}>
            {paymentMethod === 'full' && <span className="w-2 h-2 bg-white rounded-full"></span>}
          </span>
        </div>
      </label>

      <label 
        htmlFor="pay-part" 
        className={`p-4 rounded-lg border cursor-pointer transition-all ${paymentMethod === 'part' ? 'bg-blue-50 border-blue-500' : 'border-gray-200'}`}
        onClick={() => {
          setPaymentMethod('part');
          onSelect('part');
        }}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-gray-800">Pay part now, part later</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-md">
              Pay 50% now, and the rest will be automatically charged to the same payment method before your trip.
            </p>
          </div>
          <div className="relative mt-1">
            <input type="radio" id="pay-part" name="payment-option" value="part" checked={paymentMethod === 'part'} className="hidden" onChange={() => {}}/>
            <span className={`w-5 h-5 border rounded-full flex items-center justify-center transition-all ${paymentMethod === 'part' ? 'border-blue-500' : 'border-gray-400'}`}>
              {paymentMethod === 'part' && <span className="w-2 h-2 bg-blue-500 rounded-full"></span>}
            </span>
          </div>
        </div>
      </label>
    </div>
  );
};

const BookingForm: React.FC<{ onSubmit: (formData: any) => void }> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    passportNumber: '',
    nationality: '',
    dob: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg border border-gray-200 mt-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Traveler Information</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Passport Number</label>
          <input
            type="text"
            name="passportNumber"
            value={formData.passportNumber}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
          <input
            type="text"
            name="nationality"
            value={formData.nationality}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
      </div>
      
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Special Requests</h3>
        <textarea 
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          rows={3} 
          placeholder="Any special requests or requirements?"
        ></textarea>
      </div>
      
      <div className="mt-8 flex items-center">
        <input 
          type="checkbox" 
          id="terms" 
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          required
        />
        <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
          I agree to the <a href="#" className="text-blue-600 hover:underline">Terms & Conditions</a> and 
          <a href="#" className="text-blue-600 hover:underline"> Privacy Policy</a>
        </label>
      </div>
      
      <button 
        type="submit" 
        className="mt-6 w-full bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
      >
        Complete Booking
      </button>
    </form>
  );
};

const BookingSummary: React.FC<{ flight: any; paymentMethod: string }> = ({ flight, paymentMethod }) => {
  const subtotal = flight.price;
  const taxes = Math.round(flight.price * 0.1); // 10% tax
  const total = subtotal + taxes;
  
  const paymentInfo = paymentMethod === 'full' 
    ? { amount: total, due: 'Today' } 
    : { amount: Math.round(total * 0.5), due: 'Before departure' };

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Booking Summary</h2>
      
      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-600">Flight</span>
          <span className="font-medium">${flight.price}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-600">Taxes & Fees</span>
          <span className="font-medium">${taxes}</span>
        </div>
        
        <div className="border-t border-gray-200 my-4"></div>
        
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>${total}</span>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg mt-6">
          <div className="flex justify-between font-semibold text-blue-800">
            <span>To pay {paymentMethod === 'full' ? 'now' : 'today'}</span>
            <span>${paymentInfo.amount}</span>
          </div>
          {paymentMethod === 'part' && (
            <p className="text-sm text-blue-600 mt-1">
              Remaining ${total - paymentInfo.amount} due {paymentInfo.due}
            </p>
          )}
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-2">Free Cancellation</h3>
          <p className="text-sm text-gray-600">
            Cancel up to 24 hours before departure for a full refund. No cancellation fees.
          </p>
        </div>
      </div>
    </div>
  );
};

const FlightBookingPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState('full');
  const isAuthenticated = !!user;
  const [showLogin, setShowLogin] = useState(!isAuthenticated);
  
  // Get flight data from location state or use a default
  const flight = location.state?.flight || {
    airline: 'Emirates',
    price: 240,
    departure: {
      time: '12:00 pm',
      date: 'Dec 8, 2023',
      duration: '2h 28m',
      stop: 'Non-stop',
      arrivalTime: '01:28 pm',
      arrivalDate: 'Dec 8, 2023',
      route: 'JFK - LHR'
    },
    return: {
      time: '10:00 am',
      date: 'Dec 15, 2023',
      duration: '2h 10m',
      stop: 'Non-stop',
      arrivalTime: '12:10 pm',
      arrivalDate: 'Dec 15, 2023',
      route: 'LHR - JFK'
    }
  };

  const handlePaymentMethodSelect = (method: string) => {
    setPaymentMethod(method);
  };

  const handleBookingSubmit = (formData: any) => {
    console.log('Booking submitted:', { ...formData, flight, paymentMethod });
    // Here you would typically send this data to your backend
    navigate('/booking-confirmation', { state: { booking: { ...formData, flight, paymentMethod } } });
  };

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };
  
  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setShowLogin(true);
    }
  }, [isAuthenticated]);

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Sign in to complete your booking</h2>
            <p className="text-gray-600 mt-2">Enter your details to continue</p>
          </div>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
              <input
                type="email"
                id="email"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="you@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                id="password"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="••••••••"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              
              <div className="text-sm">
                <a href="/forgot-password" className="font-medium text-blue-600 hover:text-blue-500">
                  Forgot your password?
                </a>
              </div>
            </div>
            
            <div>
              <button
                type="button"
                onClick={handleLoginSuccess}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Sign in
              </button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                <FacebookIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                <GoogleIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                <AppleIcon className="h-5 w-5" />
              </button>
            </div>
            
            <div className="text-sm text-center">
              <span className="text-gray-600">Don't have an account? </span>
              <a href="/signup" className="font-medium text-blue-600 hover:text-blue-500">
                Sign up
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs 
          from={flight.departure.route.split(' - ')[0]} 
          to={flight.departure.route.split(' - ')[1]} 
          date={flight.departure.date}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <FlightDetails flight={flight} />
            <PaymentOptions onSelect={handlePaymentMethodSelect} />
            <BookingForm onSubmit={handleBookingSubmit} />
          </div>
          
          <div className="lg:sticky lg:top-8 h-fit">
            <BookingSummary flight={flight} paymentMethod={paymentMethod} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightBookingPage;
