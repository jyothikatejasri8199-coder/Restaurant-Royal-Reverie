import React from 'react';

export default function Navbar({ navigateTo, currentPath }) {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Our Menu', path: '/menu' },
    { name: 'Our Story', path: '/story' },
    { name: 'Reservations', path: '/contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-stone-950/70 backdrop-blur-md border-b border-stone-900 px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Swapped to Royal Reverie Branding */}
        <div onClick={() => navigateTo('/')} className="cursor-pointer flex items-center gap-2">
          <span className="text-xl font-serif tracking-widest font-bold uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500">
            Royal Reverie
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.path}
              onClick={() => navigateTo(link.path)}
              className={`text-sm tracking-widest uppercase font-medium transition-colors duration-300 ${
                currentPath === link.path ? 'text-amber-400 font-semibold' : 'text-stone-400 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div>
          <button 
            onClick={() => navigateTo('/contact')}
            className="border border-amber-400/40 hover:border-amber-400 text-amber-400 px-5 py-2 text-xs tracking-widest uppercase font-semibold rounded-sm transition-all duration-300 bg-amber-400/5 hover:bg-amber-400 hover:text-stone-950"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </nav>
  );
}