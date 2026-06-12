import React, { useState } from 'react';

export default function Contact() {
  const [success, setSuccess] = useState(false);

  return (
    <div className="bg-stone-950 py-24 px-6 min-h-screen flex items-center justify-center">
      <div className="max-w-xl w-full bg-stone-900/40 border border-stone-900 p-10 rounded-sm shadow-2xl backdrop-blur-md">
        <div className="text-center mb-8">
          <span className="text-xs uppercase font-bold text-amber-400 tracking-widest">Secured Booking Portal</span>
          <h2 className="text-3xl font-serif text-white mt-2">Reserve Your Table</h2>
        </div>

        {success ? (
          <div className="text-center p-8 bg-amber-400/5 border border-amber-400/20 rounded-sm space-y-3">
            <h3 className="text-lg font-serif text-amber-400">Reservation Request Logged</h3>
            <p className="text-xs text-stone-400 font-light">An automated confirmation token along with dress code metrics has been pinged to your email container.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSuccess(true); }} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Guest Identity</label>
              <input type="text" required className="w-full bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors" placeholder="e.g. Julian Montgomery" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Target Date</label>
                <input type="date" required className="w-full bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Target Hour</label>
                <input type="time" required className="w-full bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Party Size Scale</label>
              <select className="w-full bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors appearance-none">
                <option>2 Seater (Intimate Lounge)</option>
                <option>4 Seater (Standard Main Dining)</option>
                <option>6+ Seater (Private Vault Room)</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-orange-500 text-stone-950 font-bold text-xs uppercase tracking-widest py-4 rounded-sm shadow-xl transition-all duration-300">
              Finalize Secure Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}