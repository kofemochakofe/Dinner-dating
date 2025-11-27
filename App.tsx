import React, { useState } from 'react';
import { Landing } from './components/views/Landing';
import { CreateEvent } from './components/views/CreateEvent';
import { Voting } from './components/views/Voting';
import { Results } from './components/views/Results';
import { BillSplitter } from './components/views/BillSplitter';
import { ViewState, EventDetails } from './types';

export default function App() {
  const [view, setView] = useState<ViewState>(ViewState.LANDING);
  const [eventData, setEventData] = useState<EventDetails | null>(null);

  const renderView = () => {
    switch (view) {
      case ViewState.LANDING:
        return (
          <Landing 
            onCreate={() => setView(ViewState.CREATE_EVENT)} 
            onJoin={() => setView(ViewState.VOTING)}
          />
        );
      case ViewState.CREATE_EVENT:
        return (
          <CreateEvent 
            onBack={() => setView(ViewState.LANDING)}
            onComplete={(details) => {
              setEventData(details);
              setView(ViewState.VOTING);
            }} 
          />
        );
      case ViewState.VOTING:
        return (
          <Voting onFinish={() => setView(ViewState.RESULTS)} />
        );
      case ViewState.RESULTS:
        return (
          <Results onSplitBill={() => setView(ViewState.BILL_SPLIT)} />
        );
      case ViewState.BILL_SPLIT:
        return (
          <BillSplitter />
        );
      default:
        return <div>Unknown State</div>;
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-[430px] h-[100dvh] sm:h-[850px] bg-slate-900 sm:rounded-[40px] shadow-2xl overflow-hidden relative border border-slate-800 flex flex-col">
        
        {/* Top Status Bar Mockup for Immersion */}
        <div className="h-10 w-full bg-slate-900/95 backdrop-blur z-50 flex items-center justify-between px-6 shrink-0 border-b border-white/5">
          <span className="text-xs font-bold text-slate-400">9:41</span>
          <div className="flex gap-1.5">
             <div className="w-4 h-2.5 rounded-[1px] border border-slate-500"></div>
          </div>
        </div>

        {/* Dynamic Header */}
        {view !== ViewState.LANDING && (
          <div className="px-6 py-3 border-b border-white/5 flex items-center justify-between shrink-0 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
             <div 
               className="font-bold text-lg cursor-pointer"
               onClick={() => setView(ViewState.LANDING)}
             >
               DimSum <span className="text-neon-blue">Decide</span>
             </div>
             {view === ViewState.CREATE_EVENT && <span className="text-xs font-mono text-neon-pink">HOST MODE</span>}
             {view === ViewState.VOTING && <span className="text-xs font-mono text-neon-green">GUEST MODE</span>}
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden relative">
          {renderView()}
        </main>
      </div>
    </div>
  );
}