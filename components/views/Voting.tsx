import React, { useState } from 'react';
import { Button } from '../Button';
import { Restaurant } from '../../types';
import { X, Check, Star, MapPin, DollarSign, Clock } from 'lucide-react';

const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'TamJai SamGor',
    cuisine: 'Mixian / Spicy',
    priceLevel: 1,
    rating: 4.2,
    location: 'Mong Kok',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    votes: 0
  },
  {
    id: '2',
    name: 'Yardbird',
    cuisine: 'Modern Yakitori',
    priceLevel: 3,
    rating: 4.8,
    location: 'Sheung Wan',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    votes: 0
  },
  {
    id: '3',
    name: 'Genki Sushi',
    cuisine: 'Sushi',
    priceLevel: 2,
    rating: 3.8,
    location: 'Tsim Sha Tsui',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    votes: 0
  }
];

interface VotingProps {
  onFinish: () => void;
}

export const Voting: React.FC<VotingProps> = ({ onFinish }) => {
  const [tab, setTab] = useState<'time' | 'food'>('time');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [availability, setAvailability] = useState<Record<string, boolean>>({});

  const timeSlots = ['Fri Lunch', 'Fri Dinner', 'Fri Late Night', 'Sat Lunch', 'Sat Dinner'];

  const toggleTime = (slot: string) => {
    setAvailability(prev => ({
      ...prev,
      [slot]: !prev[slot]
    }));
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    // In a real app, send vote to DB
    console.log(`Voted ${direction} on ${MOCK_RESTAURANTS[currentIndex].name}`);
    if (currentIndex < MOCK_RESTAURANTS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Finished voting
      setTab('time'); // Go back or finish
      if(tab === 'food' && currentIndex === MOCK_RESTAURANTS.length - 1) {
          onFinish();
      }
    }
  };

  if (tab === 'time') {
    return (
      <div className="flex flex-col h-full p-6 animate-slide-up">
        <h2 className="text-2xl font-bold text-white mb-6">When are you free?</h2>
        <div className="grid grid-cols-1 gap-4 flex-1 content-start">
          {timeSlots.map(slot => (
            <button
              key={slot}
              onClick={() => toggleTime(slot)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${
                availability[slot]
                  ? 'bg-neon-blue/20 border-neon-blue text-white shadow-[0_0_10px_rgba(0,243,255,0.2)]'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center gap-3">
                <Clock className={`w-5 h-5 ${availability[slot] ? 'text-neon-blue' : 'text-slate-500'}`} />
                <span className="font-semibold text-lg">{slot}</span>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                 availability[slot] ? 'bg-neon-blue border-neon-blue' : 'border-slate-600'
              }`}>
                {availability[slot] && <Check className="w-4 h-4 text-slate-900" />}
              </div>
            </button>
          ))}
        </div>
        <Button onClick={() => setTab('food')} fullWidth className="mt-6">
          Next: Vote Food
        </Button>
      </div>
    );
  }

  // Food Swipe Interface
  const currentRestaurant = MOCK_RESTAURANTS[currentIndex];
  const isFinished = currentIndex >= MOCK_RESTAURANTS.length;

  return (
    <div className="flex flex-col h-full p-6">
      <div className="flex justify-center mb-4">
        <div className="bg-slate-800 rounded-full px-4 py-1">
          <span className="text-neon-blue font-bold">{currentIndex + 1}</span>
          <span className="text-slate-500"> / {MOCK_RESTAURANTS.length}</span>
        </div>
      </div>

      <div className="flex-1 relative">
        {!isFinished ? (
          <div className="absolute inset-0 bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl flex flex-col animate-slide-up">
            <div className="h-3/5 bg-slate-700 relative">
              <img 
                src={currentRestaurant.imageUrl} 
                alt={currentRestaurant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-white font-bold">{currentRestaurant.rating}</span>
              </div>
            </div>
            
            <div className="flex-1 p-6 flex flex-col justify-between bg-gradient-to-b from-slate-800 to-slate-900">
              <div>
                <h3 className="text-2xl font-black text-white mb-1">{currentRestaurant.name}</h3>
                <p className="text-neon-purple font-medium mb-3">{currentRestaurant.cuisine}</p>
                
                <div className="flex items-center gap-4 text-slate-400 text-sm">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{Array(currentRestaurant.priceLevel).fill('$').join('')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{currentRestaurant.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500">
            No more restaurants!
          </div>
        )}
      </div>

      <div className="h-24 flex items-center justify-center gap-6 mt-6">
        <button 
          onClick={() => handleSwipe('left')}
          className="w-16 h-16 rounded-full bg-slate-800 border-2 border-red-500/50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-lg active:scale-90"
        >
          <X className="w-8 h-8" />
        </button>
        <button 
          onClick={() => handleSwipe('right')}
          className="w-16 h-16 rounded-full bg-slate-800 border-2 border-green-500/50 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all shadow-lg active:scale-90"
        >
          <Check className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};