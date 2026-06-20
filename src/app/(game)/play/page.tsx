"use client";

import { useGameStore } from "@/store/useGameStore";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Dynamically import the Phaser component to avoid SSR issues
const PhaserGame = dynamic(() => import("@/components/PhaserGame"), {
  ssr: false,
});

export default function PlayPage() {
  const { day, inventory, nextDay, updateInventory } = useGameStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null; // Avoid hydration errors with Zustand

  const handleNextDay = async () => {
    // In a real app, you'd call the API route to calculate server-side effects
    // await fetch('/api/game/next-day', { method: 'POST' });
    nextDay();
    updateInventory("water", -1);
    updateInventory("food", -1);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-sans">
      <header className="bg-slate-900 p-4 shadow-md flex justify-between items-center border-b border-slate-800">
        <h1 className="text-2xl font-bold tracking-wider text-emerald-400">60secs Survival</h1>
        <div className="flex gap-6">
          <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
            <span className="text-slate-400 text-sm uppercase tracking-wider block">Day</span>
            <span className="text-xl font-bold text-white">{day}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-6">
        {/* Left Column: Action Phase (Phaser) / Game View */}
        <section className="flex-1 bg-slate-900 rounded-xl shadow-xl overflow-hidden border border-slate-800 flex flex-col">
          <div className="bg-slate-800 px-4 py-3 border-b border-slate-700">
            <h2 className="font-semibold text-slate-200">Action View</h2>
          </div>
          <div className="flex-1 relative min-h-[400px]">
             {/* This is where the Phaser canvas will mount */}
             <PhaserGame />
          </div>
        </section>

        {/* Right Column: Survival Phase UI */}
        <section className="w-full lg:w-96 flex flex-col gap-6">
          
          {/* Inventory Panel */}
          <div className="bg-slate-900 rounded-xl shadow-xl border border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-4 text-emerald-400 uppercase tracking-wider">Inventory</h3>
            <ul className="space-y-3">
              {Object.entries(inventory).length === 0 ? (
                <li className="text-slate-500 italic">Inventory is empty.</li>
              ) : (
                Object.entries(inventory).map(([item, amount]) => (
                  <li key={item} className="flex justify-between items-center bg-slate-800 p-3 rounded-lg border border-slate-700">
                    <span className="capitalize text-slate-300">{item}</span>
                    <span className="font-bold text-emerald-400">{amount}</span>
                  </li>
                ))
              )}
            </ul>
            <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 gap-3">
               <button 
                  onClick={() => updateInventory("food", 1)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  + Food
                </button>
               <button 
                  onClick={() => updateInventory("water", 1)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  + Water
                </button>
            </div>
          </div>

          {/* Action Panel */}
          <div className="bg-slate-900 rounded-xl shadow-xl border border-slate-800 p-6 flex-1 flex flex-col justify-end">
             <button 
               onClick={handleNextDay}
               className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98]"
             >
               End Day (Next Day)
             </button>
          </div>
        </section>
      </main>
    </div>
  );
}
