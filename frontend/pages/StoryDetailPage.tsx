import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeftIcon } from '../components/icons';

// Import the stories data (we'll move this to a separate file later)
const stories = [
  {
    id: 'nepal',
    location: 'Kathmandu, Nepal',
    date: 'March 06, 2025',
    readTime: '8 min read',
    title: 'The Unexpected Guide: A Lesson in Kindness at Swayambhunath',
    content: `The afternoon sun beat down on the dusty streets of Kathmandu as Ella stood at the base of the 365 steps leading to Swayambhunath Stupa. Her map was useless against the labyrinth of alleys, and the sacred monkey temple seemed to mock her from its hilltop perch.

Just as frustration threatened to overwhelm her, a small hand tugged at her sleeve. "You go to Monkey Temple?" asked a boy no older than ten, his face breaking into a gap-toothed grin. Without waiting for an answer, he gestured for her to follow.

As they ascended the ancient steps, the boy pointed out hidden shrines and shared stories of the mischievous monkeys that gave the temple its nickname. The scent of incense grew stronger with each step, mingling with the sweet aroma of marigold garlands sold by street vendors.

At the summit, as the golden spire of the stupa pierced the evening sky, Ella reached for her wallet. The boy shook his head, his dark eyes serious. "No money," he said, pressing his hands together in a namaste. "Just tell others that Kathmandu is beautiful."

In that moment, surrounded by spinning prayer wheels and the distant chanting of monks, Ella understood that the greatest treasures of travel aren't found in guidebooks, but in the unexpected connections that leave footprints on our hearts.`,
    imageUrl: 'https://picsum.photos/seed/nepal/1200/800',
  },
  {
    id: 'peru',
    location: 'Cuzco, Peru',
    date: 'Feb 27, 2025',
    readTime: '10 min read',
    title: 'Whispers of the Andes: A Journey to Machu Picchu',
    content: `Dawn painted the Andean peaks in shades of rose gold as the train from Cusco wound its way through the Sacred Valley. Alina cradled a steaming cup of coca tea, her breath visible in the crisp mountain air. Beside her, an elderly Quechua woman leaned closer, her weathered face crinkling into a smile.

"You feel it, don't you?" the woman whispered, her voice barely audible over the rhythmic clatter of the tracks. "Machu Picchu isn't just ruins—it's alive."

As the train climbed higher, the landscape transformed from lush valleys to mist-shrouded peaks. The air grew thinner, each breath a conscious effort. When the Lost City finally emerged from the clouds, Alina understood the woman's words.

Standing among the ancient stone terraces, she ran her fingers over the perfectly fitted stones that had withstood centuries. The morning mist swirled around her, carrying the faint echo of Incan chants. In that moment, the boundary between past and present dissolved, and Alina felt the weight of history settle on her shoulders—not as a burden, but as a gift.

As the sun climbed higher, burning away the mist, she realized some journeys don't just take you places—they transport you through time.`,
    imageUrl: 'https://picsum.photos/seed/peru/1200/800',
  },
  {
    id: 'boston',
    location: 'Boston, USA',
    date: 'Feb 7, 2025',
    readTime: '9 min read',
    title: `Snowfall in Boston: A Winter's Tale`,
    content: `The first snowflakes began to fall just as Emma's train pulled into South Station. By the time she reached Boston Common, the city had transformed into a scene from a snow globe. The bare branches of the elm trees wore delicate coats of white, and the gas lamps cast a golden glow on the fresh powder.

"First time seeing Boston in the snow?" A voice broke through her reverie. An elderly man with kind blue eyes and a Red Sox beanie offered her a steaming paper cup. "Hot chocolate. Best cure for a winter's day."

What began as a simple act of kindness turned into an afternoon of unexpected friendship. Henry, a retired history professor, led her along the Freedom Trail, his stories bringing the cobblestone streets to life. He showed her the hidden courtyard where revolutionaries once plotted independence and the bakery that still used Paul Revere's original gingerbread recipe.

As twilight painted the sky in shades of lavender, they sat on a bench overlooking the frozen Frog Pond. "People think history is in books," Henry said, his breath forming little clouds in the cold air. "But it's here, in these streets, in these buildings. And now, in you too."

That night, as Emma watched the snow continue to fall outside her hotel window, she realized that sometimes the best travel companions are the ones you never expected to meet.`,
    imageUrl: 'https://picsum.photos/seed/boston/1200/800',
  },
  {
    id: 'tokyo',
    location: 'Tokyo, Japan',
    date: 'April 2, 2025',
    readTime: '12 min read',
    title: `Midnight Ramen: Finding Connection in Tokyo's Neon Jungle`,
    content: `Raindrops streaked the taxi window like liquid neon as Jack watched the blur of Tokyo's Shibuya district. Twelve hours of flights and a failed attempt at the subway had left him exhausted and hungry. He tapped the driver's shoulder and pointed to a dimly lit alley where steam curled from a tiny ramen shop's vent.

The chef, an older man with a face as lined as a topographical map, took one look at Jack's bewildered expression and nodded knowingly. Without a word, he began preparing a bowl of shoyu ramen, his movements precise yet effortless.

The first sip of broth was a revelation—rich, savory, with just a hint of sweetness. The noodles had the perfect chew, the chashu melted on his tongue, and the ajitama egg's yolk oozed golden perfection. Jack closed his eyes, letting the flavors tell their story.

When he looked up, the chef was watching him with a knowing smile. "Oishii?" he asked.

"Hai, oishii desu!" Jack replied, the only Japanese phrase he knew.

The chef's laughter filled the tiny shop as he poured them both a glass of sake. For the rest of the night, they sat in comfortable silence, two strangers connected by the universal language of good food. As Jack stepped back into the rain-slicked streets, the city no longer felt overwhelming—it felt like home.

Sometimes, he realized, you don't need words to understand each other. Sometimes, all you need is a bowl of perfect ramen.`,
    imageUrl: 'https://picsum.photos/seed/tokyo/1200/800',
  },
];

const StoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const story = stories.find(story => story.id === id);

  if (!story) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Story not found</h1>
          <button 
            onClick={() => navigate('/stories')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Stories
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <article className="max-w-4xl mx-auto bg-white shadow-lg">
        {/* Header with back button */}
        <div className="p-4 border-b border-gray-200">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            aria-label="Back to stories"
          >
            <ChevronLeftIcon className="w-5 h-5 mr-1" />
            Back to Stories
          </button>
        </div>
        
        {/* Story image */}
        <div className="h-96 w-full overflow-hidden">
          <img 
            src={story.imageUrl} 
            alt={story.title} 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            loading="lazy"
          />
        </div>
        
        {/* Story content */}
        <div className="p-6 md:p-12">
          <div className="flex flex-wrap items-center text-sm text-gray-500 mb-6 gap-x-3">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {story.location}
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {story.date}
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {story.readTime}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            {story.title}
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            {story.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-lg leading-8">{paragraph}</p>
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">About the Author</h3>
            <div className="flex items-center">
              <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium">
                {story.location.split(',')[0].charAt(0)}
              </div>
              <div className="ml-4">
                <p className="font-medium text-gray-900">Travel Enthusiast</p>
                <p className="text-sm text-gray-500">Exploring the world one story at a time</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 flex justify-between items-center">
            <button 
              onClick={() => navigate(-1)}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
            >
              <ChevronLeftIcon className="w-5 h-5 mr-1" />
              Back to Stories
            </button>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors"
              aria-label="Back to top"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

export default StoryDetailPage;
