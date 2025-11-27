import React, { useState } from 'react';
import { Button } from '../Button';
import { Wand2, Loader2, Search, MapPin } from 'lucide-react';
import { extractEventDetails } from '../../services/geminiService';
import { EventDetails } from '../../types';

interface CreateEventProps {
  onComplete: (details: EventDetails) => void;
  onBack: () => void;
}

const DUMMY_WHATSAPP = `
[10:14 PM, 2/20/2024] Alex: Guys, dinner this Friday?
[10:15 PM, 2/20/2024] Sam: I'm down. Just not too expensive.
[10:16 PM, 2/20/2024] Jamie: How about spicy food? I'm craving TamJai or something similar.
[10:20 PM, 2/20/2024] Alex: Sure, TST or Mong Kok area works for me. 7:30pm?
`;

export const CreateEvent: React.FC<CreateEventProps> = ({ onComplete, onBack }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [textDump, setTextDump] = useState(DUMMY_WHATSAPP);
  const [isLoading, setIsLoading] = useState(false);
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    try {
      const details = await extractEventDetails(textDump);
      setEventDetails(details);
      setStep(2);
    } catch (e) {
      alert("Failed to analyze. Try manual entry.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirm = () => {
    if (eventDetails) onComplete(eventDetails);
  };

  return (
    <div className="flex flex-col h-full pt-6 px-6 pb-6">
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="text-slate-400 hover:text-white">Cancel</button>
        <span className="text-slate-500 font-mono text-sm">STEP {step}/2</span>
      </div>

      {step === 1 && (
        <div className="flex-1 flex flex-col space-y-6 animate-slide-up">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Details</h2>
            <p className="text-slate-400 text-sm">Paste your group chat history here. AI will grab the dates and vibes.</p>
          </div>

          <textarea
            className="w-full flex-1 bg-slate-800 border border-slate-700 rounded-xl p-4 text-slate-200 text-sm focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue resize-none font-mono leading-relaxed"
            value={textDump}
            onChange={(e) => setTextDump(e.target.value)}
            placeholder="Paste WhatsApp conversation here..."
          />

          <Button onClick={handleAnalyze} disabled={!textDump || isLoading} fullWidth>
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            {isLoading ? "Analyzing..." : "Magic Extract"}
          </Button>
        </div>
      )}

      {step === 2 && eventDetails && (
        <div className="flex-1 flex flex-col space-y-6 animate-slide-up">
           <div>
            <h2 className="text-2xl font-bold text-white mb-2">Review</h2>
            <p className="text-slate-400 text-sm">Here's what we found.</p>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
              <label className="text-xs text-neon-blue font-bold uppercase tracking-wider">Event Name</label>
              <input 
                value={eventDetails.eventName}
                onChange={(e) => setEventDetails({...eventDetails, eventName: e.target.value})}
                className="w-full bg-transparent text-xl font-bold text-white mt-1 focus:outline-none border-b border-transparent focus:border-slate-600 pb-1"
              />
            </div>

            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
              <label className="text-xs text-neon-pink font-bold uppercase tracking-wider">Dates Detected</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {eventDetails.proposedDates.map((date, i) => (
                  <span key={i} className="px-3 py-1 bg-neon-pink/10 text-neon-pink rounded-full text-sm font-medium border border-neon-pink/20">
                    {date}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
              <label className="text-xs text-neon-purple font-bold uppercase tracking-wider">Vibe Check</label>
              <p className="text-slate-300 mt-1 italic">"{eventDetails.context}"</p>
            </div>
          </div>

          <div className="mt-auto pt-6">
             <Button onClick={handleConfirm} fullWidth>
              Confirm & Pick Restaurants
             </Button>
          </div>
        </div>
      )}
    </div>
  );
};