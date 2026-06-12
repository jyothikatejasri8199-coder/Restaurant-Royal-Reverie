import React from 'react';

export default function Menu({ navigateTo }) {
  const sections = [
    {
      title: "Royal Appetizers (Shorba & Shuruat)",
      items: [
        { name: "Palace Murgh Tikka", price: "₹650", desc: "Tender chicken chunks marinated overnight in dark mustard oil, Kashmiri chilies, and hung curd, charred to perfection in our clay tandoor." },
        { name: "Truffle Infused Kasundi Paneer Tikka", price: "₹575", desc: "Premium cottage cheese blocks layered with artisanal Bengali mustard, grilled over charcoal, and finished with a delicate hint of truffle oil." },
        { name: "Crispy Avocado Papdi Chaat", price: "₹425", desc: "A modern take on a classic street favorite. Crisp flour crackers topped with tempered potatoes, fresh avocado mash, tangy tamarind, and mint chutneys." }
      ]
    },
    {
      title: "The Emperor's Mains (Shahi Grandeur)",
      items: [
        { name: "Old Delhi Style Butter Chicken", price: "₹795", desc: "Tandoori pulled chicken simmered in a rich, velvety tomato gravy, finished with an abundance of white butter and fresh kasuri methi." },
        { name: "Slow-Cooked Awadhi Mutton Rogan Josh", price: "₹895", desc: "Tender pieces of premium mutton slow-cooked in a traditional heavy-bottomed vessel with aromatic spices, saffron, and ratanjot." },
        { name: "Dal Royal Reverie", price: "₹525", desc: "Our signature black lentils slow-simmered for 24 hours over charcoal embers, enriched with organic cream and house spices." },
        { name: "Shahi Nizami Dum Biryani", price: "₹725", desc: "Fragrant long-grain basmati rice layered with spiced seasonal vegetables (or protein), saffron, and fresh mint, sealed and cooked on 'dum'." }
      ]
    }
  ];

  return (
    <div className="bg-stone-950 py-20 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-20">
          <span className="text-xs font-bold text-amber-400 tracking-widest uppercase bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 inline-block">
            The Culinary Heritage
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">The Imperial Menu</h2>
          <div className="h-[1px] w-20 bg-amber-400/40 mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {sections.map((sec, i) => (
            <div key={i} className="space-y-8">
              <h3 className="text-xl font-serif tracking-widest uppercase text-amber-300 border-b border-stone-800 pb-3">
                {sec.title}
              </h3>
              <div className="space-y-8">
                {sec.items.map((item, idx) => (
                  <div key={idx} className="group flex flex-col justify-between border-b border-stone-900/60 pb-6">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-medium text-stone-100 group-hover:text-amber-400 transition-colors duration-300">
                        {item.name}
                      </h4>
                      <span className="font-serif text-amber-400 font-medium ml-4">{item.price}</span>
                    </div>
                    <p className="text-sm text-stone-400 font-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-stone-900/30 border border-stone-900 p-8 rounded-sm max-w-2xl mx-auto">
          <p className="text-sm text-stone-400 font-light italic mb-4">All preparation follows authentic royal techniques using freshly ground micro-batch masalas.</p>
          <button onClick={() => navigateTo('/contact')} className="text-xs uppercase tracking-widest text-amber-400 font-semibold hover:underline">
            Book an Imperial Table &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}