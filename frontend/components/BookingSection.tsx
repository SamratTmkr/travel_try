import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SendIcon } from './icons';

const BookingCard: React.FC<{
  title: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  onClick?: () => void;
}> = ({ title, description, imageUrl, buttonText, onClick }) => (
    <div className="relative rounded-2xl overflow-hidden group h-80 sm:h-96 flex items-center justify-center text-center text-white p-6 sm:p-8">
        <img src={imageUrl} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center">
            <h3 className="text-3xl sm:text-4xl font-bold">{title}</h3>
            <p className="mt-4 max-w-xs text-sm sm:text-base">{description}</p>
            <button 
              onClick={onClick}
              className="flex items-center gap-2 px-6 py-3 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors mt-8"
            >
                <SendIcon className="w-5 h-5" />
                {buttonText}
            </button>
        </div>
    </div>
);

const BookingSection: React.FC = () => {
  const navigate = useNavigate();

  const handleFlightsClick = () => {
    navigate('/flights');
  };

  const handleHotelsClick = () => {
    navigate('/hotels');
  };
    return (
        <section className="px-4 sm:px-8 py-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Book your flights and Hotels</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <BookingCard 
                    title="Flights"
                    description="Search and book your suitable flights for your destination"
                    imageUrl="https://picsum.photos/seed/airplane/800/600"
                    buttonText="Show Flights"
                    onClick={handleFlightsClick}
                />
                <BookingCard 
                    title="Hotels"
                    description="Search and book your hotel for your luxury and comfort stay"
                    imageUrl="https://picsum.photos/seed/hotel/800/600"
                    buttonText="Show Hotels"
                    onClick={handleHotelsClick}
                />
            </div>
        </section>
    );
};

export default BookingSection;
