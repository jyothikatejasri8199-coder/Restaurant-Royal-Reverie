import React from 'react';

export default function Footer({ navigateTo }) {
  return (
    <footer className="bg-stone-950 border-t border-stone-900 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-serif text-sm tracking-wider uppercase text-amber-400">Royal Reverie</p>
          <p className="text-xs text-stone-500 mt-1">&copy; 2026 Royal Reverie Luxury Group. All Privileges Reserved.</p>
        </div>
        <div className="flex gap-6 text-xs uppercase tracking-widest text-stone-400 font-medium">
          <button onClick={() => navigateTo('/')} className="hover:text-amber-400 transition-colors">Home</button>
          <button onClick={() => navigateTo('/menu')} className="hover:text-amber-400 transition-colors">Menu</button>
          <button onClick={() => navigateTo('/contact')} className="hover:text-amber-400 transition-colors">Contact</button>
        </div>
      </div>
    </footer>
  );
}