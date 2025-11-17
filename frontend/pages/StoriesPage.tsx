import React from 'react';
import { Link } from 'react-router-dom';
import { AtlasIcon, ArrowRightIcon } from '../components/icons';

// --- Data ---
const featuredStories = [
  {
    title: 'Amazing horse ride with soul mate',
    imageUrl: 'https://picsum.photos/seed/horse/400/600',
    showLogo: true,
  },
  {
    title: 'The cold ice bath in Sweden',
    imageUrl: 'https://picsum.photos/seed/icebath/400/600',
  },
  {
    title: 'The unforgettable camping night',
    imageUrl: 'https://picsum.photos/seed/camping/400/600',
  },
];

const topStories = [
  {
    id: 'nepal',
    location: 'Kathmandu, Nepal',
    date: 'March 06, 2025',
    readTime: '5 min read',
    title: 'The Unexpected Guide',
    excerpt: 'Ella, a solo traveler, struggled with directions to Swayambhunath Stupa. A street kid noticed her confusion and, with a bright smile, led her up the steps. As they reached the top, the golden stupa glowing in the sunset, she handed him some money. He refused, simply saying, "Just tell others that Kathmandu is beautiful."',
    imageUrl: 'https://picsum.photos/seed/nepal/600/400',
  },
  {
    id: 'peru',
    location: 'Cuzco, Peru',
    date: 'Feb 27, 2025',
    readTime: '7 min read',
    title: 'Train to Machu Picchu',
    excerpt: 'As the train weaved through the Peruvian mountains, Alina sipped coca tea and stared at the mist-covered peaks. A local whispered, “Machu Picchu isn’t just ruins—it’s alive.” When she finally stood before the Lost City, she felt it—history breathing all around her.',
    imageUrl: 'https://picsum.photos/seed/peru/600/400',
  },
  {
    id: 'boston',
    location: 'Boston, USA',
    date: 'Feb 7, 2025',
    readTime: '6 min read',
    title: 'Snowfall in Boston',
    excerpt: 'Emma arrived in Boston just as the first snowfall of the season began. Walking through Boston Common, she felt like she had stepped into a winter postcard. A kind old stranger offered her a hot chocolate, and they ended up chatting for hours about the city\'s rich history.',
    imageUrl: 'https://picsum.photos/seed/boston/600/400',
  },
  {
    id: 'tokyo',
    location: 'Tokyo, Japan',
    date: 'April 2, 2025',
    readTime: '12 min read',
    title: 'Midnight Lights in Tokyo',
    excerpt: 'As Jake strolled through Shibuya Crossing at midnight, the neon lights reflected in his eyes like a dream. A kind old man at a ramen stall offered him a bowl, and despite the language barrier, they shared laughter and warmth over the steaming broth. Tokyo, he realized, spoke the language of connection.',
    imageUrl: 'https://picsum.photos/seed/tokyo/600/400',
  },
  {
    location: 'Sahara, Morocco',
    date: 'Jan 17, 2025',
    readTime: '4 min read',
    title: 'Tea in the Sahara – Morocco',
    excerpt: 'Wandering through the golden dunes of the Sahara, Sophia felt lost—until a nomad invited her to his tent for tea. As she watched him pour the tea from high above, saying, "The first cup is bitter like life, the second strong like love, the third sweet like friendship." She never forgot those words.',
    imageUrl: 'https://picsum.photos/seed/sahara/600/400',
  },
  {
    location: 'Venice, Italy',
    date: 'Feb 20, 2025',
    readTime: '12 min read',
    title: 'Gondola Romance in Venice',
    excerpt: 'On a solo trip to Venice, Ava found herself on a gondola at sunset. The gondolier hummed an old Italian love song, and for a moment, she imagined she was in a timeless romance. The city didn\'t just float on water; it floated on stories.',
    imageUrl: 'https://picsum.photos/seed/venice/600/400',
  },
   {
    location: 'Amazon, Brazil',
    date: 'Dec 18, 2024',
    readTime: '11 min read',
    title: 'Lost in the Amazon',
    excerpt: 'Ethan was deep in the Amazon rainforest when he strayed from his guide. As panic set in, a local boy appeared from nowhere and led him back to camp. Later that night, sitting by the fire, the boy whispered, "The jungle watches over those who respect it." Ethan slept peacefully under the vast, starry sky.',
    imageUrl: 'https://picsum.photos/seed/amazon/600/400',
  },
  {
    location: 'Istanbul, Turkey',
    date: 'Sep 12, 2023',
    readTime: '15 min read',
    title: 'A Stranger in Istanbul',
    excerpt: 'Lost in the Grand Bazaar, Mark struggled with directions until a shopkeeper invited him in for Turkish tea. They spoke in broken English, laughing over mispronounced words, and when Mark finally found his way out, he realized something—the real treasure of Istanbul wasn\'t the souvenirs, but its people.',
    imageUrl: 'https://picsum.photos/seed/istanbul/600/400',
  },
];


// --- Components ---
interface FeaturedStory {
  title: string;
  imageUrl: string;
  showLogo?: boolean;
}

const FeaturedStoryCard: React.FC<{ story: FeaturedStory }> = ({ story }) => (
  <div className="relative rounded-2xl overflow-hidden h-96 group text-white">
    <img src={story.imageUrl} alt={story.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
    <div className="absolute top-0 left-0 p-6">
      {story.showLogo && (
        <div className="flex items-center gap-2">
          <AtlasIcon className="h-6 w-6" />
          <span className="font-bold">AtlasXplore</span>
        </div>
      )}
    </div>
    <div className="absolute bottom-0 left-0 p-6">
      <h3 className="text-3xl font-bold">{story.title}</h3>
    </div>
  </div>
);

interface TopStory {
  location: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  imageUrl: string;
}

const TopStoryCard: React.FC<{ story: TopStory }> = ({ story }) => (
  <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
    <div className="h-56">
        <img src={story.imageUrl} alt={story.title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex flex-wrap items-center text-xs text-gray-500 mb-2 gap-x-2">
        <span>{story.location}</span>
        <span className="text-gray-300">•</span>
        <span>{story.date}</span>
        <span className="text-gray-300">•</span>
        <span>{story.readTime}</span>
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{story.title}</h3>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">{story.excerpt}</p>
      <Link to={`/stories/${story.id || 'default'}`} className="flex items-center gap-2 text-blue-600 font-semibold hover:underline mt-auto">
        Read Full Story <ArrowRightIcon className="w-4 h-4" />
      </Link>
    </div>
  </article>
);


// --- Page ---
const StoriesPage: React.FC = () => {
  return (
    <div className="px-4 sm:px-8 py-10">
      {/* Featured Stories Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Featured Stories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredStories.map((story) => (
            <FeaturedStoryCard key={story.title} story={story} />
          ))}
        </div>
      </section>

      {/* Top Travel Stories Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Top Travel Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {topStories.map((story) => (
            <TopStoryCard key={story.title} story={story} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default StoriesPage;
