import React from 'react';

export default function Home({ navigateTo }) {
  return (
    <div>
      {/* Luxury Royal Reverie Hero Banner */}
      <section 
        className="relative min-h-[90vh] flex items-center bg-cover bg-center bg-no-repeat"
        // Updated to a stunning luxury hotel dining backdrop
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2074&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <span className="text-amber-400 text-xs tracking-widest font-bold uppercase bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 inline-block">
              The Grand Dining Room
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight font-light">
              Welcome to <br /><span className="italic font-normal text-amber-300">Royal Reverie</span>
            </h1>
            <p className="text-stone-400 text-lg max-w-md font-light leading-relaxed">
              Indulge in an elevated culinary paradise nestled inside a world of timeless majesty and regal service.
            </p>
            <div className="flex gap-4 pt-4">
              <button onClick={() => navigateTo('/menu')} className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-orange-500 text-stone-950 font-bold tracking-wider text-xs uppercase rounded-sm shadow-xl transition-all duration-300">
                View Culinary Collection
              </button>
              <button onClick={() => navigateTo('/story')} className="px-8 py-4 bg-stone-900/80 hover:bg-stone-800 text-white font-semibold tracking-wider text-xs uppercase border border-stone-800 rounded-sm transition-all duration-300">
                Our Heritage
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Teaser Section */}
      <section className="bg-stone-950 py-24 px-6 border-b border-stone-900">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div className="space-y-3">
            <div className="text-amber-400 font-serif text-3xl">01</div>
            <h3 className="text-lg uppercase tracking-wider font-semibold text-stone-200">Artisanal Sourcing</h3>
            <p className="text-sm text-stone-400 font-light">Partnering directly with local micro-farms and deep-sea line fishers daily.</p>
          </div>
          <div className="space-y-3">
            <div className="text-amber-400 font-serif text-3xl">02</div>
            <h3 className="text-lg uppercase tracking-wider font-semibold text-stone-200">The Ember Kitchen</h3>
            <p className="text-sm text-stone-400 font-light">Over 80% of our menu items embrace dynamic elements of open woodfire smoke.</p>
          </div>
          <div className="space-y-3">
            <div className="text-amber-400 font-serif text-3xl">03</div>
            <h3 className="text-lg uppercase tracking-wider font-semibold text-stone-200">Curated Cellar</h3>
            <p className="text-sm text-stone-400 font-light">Over 300 rare vintage bottles handpicked by top-tier certified sommeliers.</p>
          </div>
        </div>
      </section>
    </div>
  );
}