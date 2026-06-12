import React from 'react';

export default function Story() {
  return (
    <div className="bg-stone-950 py-20 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Visual Frame - Premium Royal Restaurant Interior */}
        <div className="relative w-full h-[400px] md:h-[550px]">
          {/* Royal Corner Accent Brackets */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-amber-400/40 z-0" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-amber-400/40 z-0" />
          
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
            alt="Royal Reverie Grand Dining Hall" 
            className="relative z-10 w-full h-full object-cover rounded-sm shadow-2xl border border-stone-900/60 transition-transform duration-700 hover:scale-[1.015]"
            onError={(e) => {
              // Graceful fallback if the asset network request drops
              e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'><rect width='100%' height='100%' fill='%231c1917'/><text x='50%' y='50%' font-family='serif' font-size='18' fill='%23fbbf24' text-anchor='middle'>Royal Reverie Dining Hall</text></svg>";
            }}
          />
        </div>
        
        {/* Captivating Narrative Content */}
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold bg-amber-400/10 px-3 py-1 rounded-md border border-amber-400/20 inline-block">
            Our Royal Roots
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            Flavors Born in Palaces, <br />
            <span className="italic text-amber-300 font-normal">Served for the Modern Connoisseur</span>
          </h2>
          <p className="text-stone-300 text-sm font-light leading-relaxed">
            The story of <strong>Royal Reverie</strong> begins centuries ago in the majestic, aromatic royal courts of India. Our philosophy centers on resurrecting the lost culinary arts of the Nizams, Nawabs, and Maharajas, transforming legendary dining secrets into modern reality.
          </p>
          <p className="text-stone-400 text-sm font-light leading-relaxed">
            We don't believe in shortcuts. Our signature masalas are hand-pounded using heavy stone mortars, and our slow-cooking processes follow centuries-old 'Dum' secrets where flavors are trapped in copper pots using fresh dough seals. It is an exquisite culinary theater designed to indulge all your five senses.
          </p>
          
          {/* Key Metric Highlights */}
          <div className="pt-6 border-t border-stone-900 grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-3xl font-serif text-amber-400">24 Hours</h4>
              <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">Slow Charcoal Smoked Dal</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif text-amber-400">Pure Gold</h4>
              <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">Saffron & Spice Standards</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}