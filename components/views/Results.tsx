import React from 'react';
import { Button } from '../Button';
import { Crown, Calendar, PartyPopper } from 'lucide-react';

interface ResultsProps {
  onSplitBill: () => void;
}

export const Results: React.FC<ResultsProps> = ({ onSplitBill }) => {
  return (
    <div className="flex flex-col h-full p-6 animate-slide-up">
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <div className="bg-slate-800 p-6 rounded-full border border-slate-700 relative">
          <Crown className="w-16 h-16 text-yellow-400" />
          <div className="absolute -top-2 -right-2 bg-neon-pink text-white text-xs font-bold px-2 py-1 rounded-full">
            Winner
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-black text-white mb-2">TamJai SamGor</h2>
          <p className="text-slate-400">Mong Kok • Spicy</p>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 w-full max-w-xs">
          <div className="flex items-center gap-3 text-slate-200">
            <Calendar className="w-5 h-5 text-neon-blue" />
            <span className="font-semibold">Friday Dinner</span>
            <span className="text-slate-500 text-sm ml-auto">5/5 Free</span>
          </div>
        </div>

        <div className="w-full max-w-xs pt-8 space-y-3">
           <div className="flex justify-between text-sm text-slate-400 mb-1">
             <span>Yardbird</span>
             <span>3 votes</span>
           </div>
           <div className="w-full bg-slate-800 rounded-full h-2">
             <div className="bg-slate-600 h-2 rounded-full" style={{ width: '60%' }}></div>
           </div>
        </div>
      </div>

      <div className="mt-8">
        <Button onClick={onSplitBill} fullWidth>
          <PartyPopper className="w-5 h-5" />
          Meal Over? Split Bill
        </Button>
      </div>
    </div>
  );
};