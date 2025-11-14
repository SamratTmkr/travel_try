import React from 'react';

const inspirationData = [
  {
    title: 'The top 10 most visited famous cities in the world',
    description: 'Get the unbeatable experience visiting the best and most visited cities of the world.',
    imageUrl: 'https://picsum.photos/seed/newyork/600/400',
  },
  {
    title: 'Explore the seven wonders of the world',
    description: "Explore the world's seven wonders and mark some of the greatest beauty off your list.",
    imageUrl: 'https://picsum.photos/seed/tajmahal/600/400',
  },
  {
    title: "World's top destinations during and post COVID timeline",
    description: 'The breathtaking places where you soul feels the divine pleasure.',
    imageUrl: 'https://picsum.photos/seed/milkyway/600/400',
  },
];

const InspirationCard: React.FC<{item: typeof inspirationData[0]}> = ({ item }) => (
    <div className="relative rounded-2xl overflow-hidden group h-64">
        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-0 left-0 p-4 sm:p-6 text-white">
            <h3 className="text-lg sm:text-xl font-bold">{item.title}</h3>
            <p className="text-sm mt-2">{item.description}</p>
        </div>
    </div>
);


const Inspiration: React.FC = () => {
  return (
    <section className="px-4 sm:px-8 py-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Get inspiration for your next trip</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {inspirationData.map((item, index) => (
            <InspirationCard key={index} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Inspiration;
