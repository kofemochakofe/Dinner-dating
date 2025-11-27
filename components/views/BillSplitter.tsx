import React, { useState } from 'react';
import { Button } from '../Button';
import { BillItem, User } from '../../types';
import { Receipt, CheckCircle2, DollarSign } from 'lucide-react';

const MOCK_ITEMS: BillItem[] = [
  { id: '1', name: 'Mixian w/ Pork', price: 42, assignedTo: [] },
  { id: '2', name: 'Lemon Tea (Cold)', price: 3, assignedTo: [] },
  { id: '3', name: 'Chicken Wings (5pcs)', price: 28, assignedTo: [] },
  { id: '4', name: 'Cucumber Salad', price: 18, assignedTo: [] },
];

const MOCK_USERS: User[] = [
  { id: 'u1', name: 'You', avatarColor: 'bg-neon-blue' },
  { id: 'u2', name: 'Alex', avatarColor: 'bg-neon-pink' },
  { id: 'u3', name: 'Sam', avatarColor: 'bg-neon-purple' },
];

export const BillSplitter: React.FC = () => {
  const [items, setItems] = useState<BillItem[]>(MOCK_ITEMS);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const toggleAssign = (userId: string) => {
    if (!selectedItemId) return;
    
    setItems(prev => prev.map(item => {
      if (item.id === selectedItemId) {
        const isAssigned = item.assignedTo.includes(userId);
        return {
          ...item,
          assignedTo: isAssigned 
            ? item.assignedTo.filter(id => id !== userId)
            : [...item.assignedTo, userId]
        };
      }
      return item;
    }));
  };

  const getMyTotal = () => {
    return items.reduce((acc, item) => {
      if (item.assignedTo.includes('u1')) {
        return acc + (item.price / item.assignedTo.length);
      }
      return acc;
    }, 0);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 animate-slide-up">
      {/* Receipt Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <Receipt className="text-slate-400" />
          <h2 className="text-xl font-bold text-white">Tap item to split</h2>
        </div>

        {items.map(item => (
          <div 
            key={item.id}
            onClick={() => setSelectedItemId(item.id)}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              selectedItemId === item.id 
                ? 'bg-slate-800 border-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.1)]' 
                : 'bg-slate-900 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-slate-200 font-medium">{item.name}</span>
              <span className="text-white font-bold">${item.price}</span>
            </div>
            
            <div className="flex flex-wrap gap-1 min-h-[24px]">
               {item.assignedTo.length === 0 && <span className="text-xs text-slate-600 italic">Unassigned</span>}
               {item.assignedTo.map(uid => {
                 const user = MOCK_USERS.find(u => u.id === uid);
                 return (
                   <span key={uid} className={`text-xs px-2 py-0.5 rounded-full text-white ${user?.avatarColor}`}>
                     {user?.name}
                   </span>
                 );
               })}
            </div>
          </div>
        ))}
      </div>

      {/* Action Area */}
      <div className="bg-slate-900 border-t border-slate-800 p-4 pb-8 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.5)] z-10">
        {selectedItemId ? (
          <div className="animate-slide-up">
            <p className="text-center text-slate-400 text-sm mb-3">Who ate this?</p>
            <div className="flex justify-center gap-4 mb-4">
              {MOCK_USERS.map(user => {
                const isSelected = items.find(i => i.id === selectedItemId)?.assignedTo.includes(user.id);
                return (
                  <button 
                    key={user.id}
                    onClick={() => toggleAssign(user.id)}
                    className={`flex flex-col items-center gap-2 transition-transform active:scale-95`}
                  >
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${
                      isSelected ? `border-white ${user.avatarColor}` : 'border-slate-700 bg-slate-800'
                    }`}>
                      <span className={`font-bold ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                        {user.name.charAt(0)}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">{user.name}</span>
                  </button>
                );
              })}
            </div>
            <Button variant="ghost" fullWidth onClick={() => setSelectedItemId(null)}>Done Selecting</Button>
          </div>
        ) : (
          <div className="space-y-4 animate-slide-up">
            <div className="flex justify-between items-end border-b border-slate-800 pb-4">
              <div>
                <p className="text-slate-400 text-sm">Your Share</p>
                <p className="text-3xl font-black text-white flex items-start">
                  <span className="text-lg mt-1 mr-1">$</span>
                  {getMyTotal().toFixed(1)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-sm">Total Bill</p>
                <p className="text-lg font-bold text-slate-300">${items.reduce((a,b)=>a+b.price,0)}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button variant="payme" className="text-sm">
                <span className="font-bold italic">PayMe</span>
              </Button>
              <Button variant="fps" className="text-sm">
                 FPS
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};