import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Anchor, Users, Plane, ArrowRight } from 'lucide-react';

export const ExperiencesPage: React.FC = () => {
  return (
    <div className="bg-white pt-20">
      
      {/* 1. Wildlife - Large Central Focus */}
      <section className="relative h-screen flex items-center justify-center bg-secondary text-white overflow-hidden">
         <img 
            src="https://picsum.photos/1920/1080?random=101" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105" 
            alt="Wildlife"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-secondary/50"></div>
         
         <div className="relative z-10 text-center max-w-4xl px-6">
            <div className="mb-6 inline-block p-4 border rounded-full border-white/20 backdrop-blur-sm">
                <Camera size={32} className="text-accent"/>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 text-white">Face-to-Face</h1>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-accent/90 mb-12">
                This is not a zoo. This is the wild heart of evolution. Walk amongst Indri Indri, track fossa, and witness nature's rarest creations in their own home.
            </p>
         </div>
      </section>

      {/* 2. Lodges - Horizontal Film Strip */}
      <section className="py-32 bg-[#F9F7F2] overflow-hidden">
         <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
             <div>
                <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">Sanctuaries</span>
                <h2 className="text-4xl font-serif font-bold text-secondary mt-2">Barefoot Luxury</h2>
             </div>
             <p className="max-w-md text-gray-500 text-sm hidden md:block">We partner exclusively with lodges that blend world-class comfort with deep sustainability.</p>
         </div>

         {/* Horizontal Scroll Strip */}
         <div className="flex space-x-8 overflow-x-auto pb-12 px-6 hide-scrollbar">
             {[1,2,3,4].map((i) => (
                 <div key={i} className="min-w-[400px] md:min-w-[600px] relative group cursor-pointer">
                     <img src={`https://picsum.photos/600/400?random=30${i}`} className="w-full h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Lodge" />
                     <div className="absolute bottom-6 left-6 bg-white p-4">
                         <h3 className="font-serif font-bold text-secondary">Masoala Forest Lodge</h3>
                         <span className="text-xs text-gray-400 uppercase tracking-widest">Treehouse Suite</span>
                     </div>
                 </div>
             ))}
         </div>
      </section>

      {/* 3. Culture - Organic Layout */}
      <section className="py-32 bg-white">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
              <div className="md:w-1/2 relative">
                  <div className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full overflow-hidden border-8 border-accent/20 mx-auto">
                      <img src="https://picsum.photos/800/800?random=104" className="w-full h-full object-cover" alt="Culture" />
                  </div>
              </div>
              <div className="md:w-1/2 space-y-8">
                  <Users size={40} className="text-primary" strokeWidth={1} />
                  <h2 className="text-5xl font-serif font-bold text-secondary">Deep Connection</h2>
                  <p className="text-lg text-gray-600 leading-relaxed font-light">
                      Madagascar is defined by "Fihavanana"—a kinship that binds people. Our journeys facilitate genuine, respectful interactions with local communities, from the Vezo fishermen to the Zafimaniry woodcarvers.
                  </p>
                  <div className="pl-6 border-l-2 border-primary">
                      <p className="italic text-gray-500">"We didn't just visit a village; we were welcomed into a home."</p>
                  </div>
              </div>
          </div>
      </section>

      {/* 4. Logistics - Minimal Statistics */}
      <section className="py-32 bg-secondary text-white">
          <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  <div>
                      <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-4 block">Logistics</span>
                      <h2 className="text-4xl font-serif font-bold mb-6">Seamless Motion</h2>
                      <p className="text-gray-400 leading-relaxed mb-8">
                          The greatest luxury in Madagascar is time. We reclaim it for you by bypassing crumbling roads with a fleet of private Cessna Caravans and helicopters.
                      </p>
                      <Link to="/contact" className="text-white border-b border-white pb-1 hover:text-accent hover:border-accent transition-colors uppercase tracking-widest text-xs font-bold">
                          Design My Experience
                      </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                      <div className="p-8 border border-white/10 hover:bg-white/5 transition-colors">
                          <Plane size={32} className="text-primary mb-4" />
                          <h3 className="text-3xl font-bold mb-2">0</h3>
                          <p className="text-xs uppercase tracking-widest text-gray-500">Hours on Commercial Flights</p>
                      </div>
                      <div className="p-8 border border-white/10 hover:bg-white/5 transition-colors">
                          <Anchor size={32} className="text-primary mb-4" />
                          <h3 className="text-3xl font-bold mb-2">24/7</h3>
                          <p className="text-xs uppercase tracking-widest text-gray-500">On-Ground Support</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>
    </div>
  );
};
