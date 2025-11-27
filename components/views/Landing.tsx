import React from 'react';
import { Button } from '../Button';
import { Utensils, Users, ArrowRight } from 'lucide-react';

interface LandingProps {
  onCreate: () => void;
  onJoin: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onCreate, onJoin }) => {
  return (
    <div className="flex flex-col h-full justify-between py-12 px-6">
      <div className="space-y-6 text-center mt-12">
        <div className="relative inline-block">
          <div className="absolute -inset-1 bg-gradient-to-r from-neon-pink to-neon-blue rounded-full blur opacity-75 animate-pulse-fast"></div>
          <div className="relative bg-slate-900 rounded-full p-4 border border-slate-700">
            <Utensils className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl font-black tracking-tight text-white">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">
            DimSum
          </span> Decide
        </h1>
        
        <p className="text-slate-400 text-lg max-w-xs mx-auto">
          Stop arguing about where to eat in HK. 
          <br/>AI-powered planning.
        </p>
      </div>

      <div className="space-y-4 w-full max-w-sm mx-auto mb-8 animate-slide-up">
        <Button onClick={onCreate} fullWidth>
          <Utensils className="w-5 h-5" />
          Create New Event
        </Button>
        <Button onClick={onJoin} variant="secondary" fullWidth>
          <Users className="w-5 h-5" />
          Join with Code
        </Button>
        
        <div className="pt-4 text-center">
          <p className="text-xs text-slate-600 uppercase tracking-widest">Recent Events</p>
          <div className="mt-2 p-3 bg-slate-800/50 rounded-lg border border-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-800 transition-colors" onClick={onJoin}>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-neon-green"></div>
              <span className="text-sm font-medium text-slate-300">Friday Hotpot @ MK</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </div>
    </div>
  );
};