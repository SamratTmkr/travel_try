import React, { useState } from 'react';
import {
  AtlasIcon, BellIcon, UploadIcon, PencilIcon, PlaneIcon, BedIcon,
  ChevronDownIcon, CalendarIcon, ClockIcon, BuildingIcon, TicketIcon, ChevronRightIcon,
} from '../components/icons';

type ProfileTab = 'account' | 'history' | 'payment';
type BookingTab = 'flights' | 'stays';

const flightBookings = [
  { from: 'Newark(EWR)', to: 'Newark(EWR)', startTime: '12:00 pm', endTime: '6:00 pm', date: '12-11-22', flightTime: 'Newark(EWR)', gate: 'A12', seat: '128' },
  { from: 'Newark(EWR)', to: 'Newark(EWR)', startTime: '12:00 pm', endTime: '6:00 pm', date: '12-11-22', flightTime: 'Newark(EWR)', gate: 'A12', seat: '128' },
  { from: 'Newark(EWR)', to: 'Newark(EWR)', startTime: '12:00 pm', endTime: '6:00 pm', date: '12-11-22', flightTime: 'Newark(EWR)', gate: 'A12', seat: '128' },
];

const stayBookings = [
  { hotelName: 'The Royal Hotel Japan', location: 'Tokyo, Japan', checkIn: '15-11-22', checkOut: '20-11-22', imageUrl: 'https://picsum.photos/seed/hotel1/200/200' },
  { hotelName: 'Marina Bay Sand', location: 'Singapore', checkIn: '02-12-22', checkOut: '05-12-22', imageUrl: 'https://picsum.photos/seed/hotel8/200/200' },
  { hotelName: 'Burj Al Arab', location: 'Dubai, UAE', checkIn: '10-01-23', checkOut: '15-01-23', imageUrl: 'https://picsum.photos/seed/hotel4/200/200' },
];

const ProfileHeader: React.FC = () => (
  <header className="flex justify-between items-center p-4">
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-2">
        <AtlasIcon className="h-7 w-7 text-blue-500" />
        <span className="text-xl font-bold text-gray-800">AtlasXplore</span>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-blue-500">
          <PlaneIcon className="w-5 h-5" /> Find Flight
        </a>
        <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-blue-500 border-b-2 border-blue-500 pb-1">
          <BedIcon className="w-5 h-5" /> Find Stays
        </a>
      </nav>
    </div>
    <div className="flex items-center gap-4">
      <button className="relative text-gray-500 hover:text-gray-800">
        <BellIcon className="w-6 h-6" />
        <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
      </button>
      <img
        src="https://picsum.photos/seed/avatar-main/40/40"
        alt="User Avatar"
        className="w-9 h-9 rounded-full object-cover border-2 border-gray-300"
      />
    </div>
  </header>
);

const FlightTicket: React.FC<{ booking: typeof flightBookings[0] }> = ({ booking }) => (
  <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-4">
    <div className="flex items-center gap-4">
      <div className="bg-gray-100 p-2 rounded-lg">
        <img src="https://companieslogo.com/img/orig/EK.D.DU-b3378d38.png?t=1635325992" alt="Emirates logo" className="w-8 h-8 object-contain" />
      </div>
      <div>
        <p className="font-semibold text-gray-800">{booking.from}</p>
        <p className="text-lg font-bold text-gray-900">{booking.startTime}</p>
      </div>
      <span className="text-gray-400 mx-2">-</span>
      <div>
        <p className="font-semibold text-gray-800">{booking.to}</p>
        <p className="text-lg font-bold text-gray-900">{booking.endTime}</p>
      </div>
    </div>
    <div className="flex-grow grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm w-full">
      <div className="flex items-center gap-2">
        <CalendarIcon className="w-5 h-5 text-gray-400" />
        <div><p className="text-xs text-gray-500">Date</p><p className="font-medium">{booking.date}</p></div>
      </div>
      <div className="flex items-center gap-2">
        <ClockIcon className="w-5 h-5 text-gray-400" />
        <div><p className="text-xs text-gray-500">Flight time</p><p className="font-medium">{booking.flightTime}</p></div>
      </div>
      <div className="flex items-center gap-2">
        <BuildingIcon className="w-5 h-5 text-gray-400" />
        <div><p className="text-xs text-gray-500">Gate</p><p className="font-medium">{booking.gate}</p></div>
      </div>
      <div className="flex items-center gap-2">
        <TicketIcon className="w-5 h-5 text-gray-400" />
        <div><p className="text-xs text-gray-500">Seat no.</p><p className="font-medium">{booking.seat}</p></div>
      </div>
    </div>
    <div className="flex items-center gap-2 w-full lg:w-auto mt-4 lg:mt-0">
      <button className="flex-grow lg:flex-none px-4 py-2 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors text-sm">Download Ticket</button>
      <button className="p-2 border rounded-lg text-gray-600 hover:bg-gray-100"><ChevronRightIcon className="w-5 h-5" /></button>
    </div>
  </div>
);

const StayBookingCard: React.FC<{ booking: typeof stayBookings[0] }> = ({ booking }) => (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center gap-4 mb-4">
        <div className="flex items-center gap-4 w-full md:w-2/5">
            <img src={booking.imageUrl} alt={booking.hotelName} className="w-16 h-16 rounded-lg object-cover" />
            <div>
                <h4 className="font-semibold text-gray-800">{booking.hotelName}</h4>
                <p className="text-sm text-gray-500">{booking.location}</p>
            </div>
        </div>
        <div className="flex-grow grid grid-cols-2 sm:grid-cols-2 gap-4 text-sm text-gray-700 w-full">
            <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
                <div>
                    <p className="text-xs text-gray-500">Check-in</p>
                    <p className="font-medium">{booking.checkIn}</p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-gray-400" />
                <div>
                    <p className="text-xs text-gray-500">Check-out</p>
                    <p className="font-medium">{booking.checkOut}</p>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto mt-4 md:mt-0 ml-auto">
            <button className="w-full md:w-auto px-4 py-2 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors text-sm">
                View E-ticket
            </button>
             <button className="p-2 border rounded-lg text-gray-600 hover:bg-gray-100">
                <ChevronRightIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
);


const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('history');
  const [activeBookingTab, setActiveBookingTab] = useState<BookingTab>('flights');

  return (
    <div className="bg-blue-50 min-h-screen p-4">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm">
        <ProfileHeader />
        
        <main className="px-4 sm:px-8 pb-8">
          {/* Banner */}
          <section className="relative h-56 sm:h-72 rounded-2xl overflow-hidden mt-4">
            <img src="https://picsum.photos/seed/cover/1200/400" alt="Cover photo" className="w-full h-full object-cover" />
            <button className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm text-gray-700 text-sm font-medium rounded-lg hover:bg-white">
              <UploadIcon className="w-4 h-4" /> Upload new cover
            </button>
          </section>

          {/* Profile Info */}
          <div className="relative flex flex-col items-center sm:items-start sm:flex-row -mt-16 sm:-mt-12 px-4">
            <div className="relative">
              <img
                src="https://picsum.photos/seed/profile-main/150/150"
                alt="Preetam Ganesh"
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-white shadow-md"
              />
              <button className="absolute bottom-2 right-2 bg-white p-1.5 rounded-full shadow-md text-gray-600 hover:bg-gray-100">
                <PencilIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 sm:mt-16 sm:ml-6 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Preetam Ganesh</h1>
              <p className="text-gray-500">preetamsthings@gmail.com</p>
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
          
          {activeTab === 'history' && (
             <section className="mt-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Tickets/Bookings</h2>
                    <button className="flex items-center gap-2 text-sm font-medium text-gray-600">
                        Upcoming <ChevronDownIcon className="w-4 h-4" />
                    </button>
                </div>
                
                <div className="flex items-center gap-4 border-b border-gray-200">
                    <button onClick={() => setActiveBookingTab('flights')} className={`flex items-center gap-2 py-3 px-4 font-medium text-sm ${activeBookingTab === 'flights' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                        <PlaneIcon className="w-5 h-5" /> Flights
                    </button>
                    <button onClick={() => setActiveBookingTab('stays')} className={`flex items-center gap-2 py-3 px-4 font-medium text-sm ${activeBookingTab === 'stays' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                        <BedIcon className="w-5 h-5" /> Stays
                    </button>
                </div>
                
                <div className="mt-6">
                  {activeBookingTab === 'flights' && flightBookings.map((booking, index) => (
                    <FlightTicket key={index} booking={booking} />
                  ))}
                  {activeBookingTab === 'stays' && stayBookings.map((booking, index) => (
                    <StayBookingCard key={index} booking={booking} />
                  ))}
                </div>
             </section>
          )}

        </main>
      </div>
    </div>
  );
};

export default ProfilePage;