import React from 'react';
import { DESTINATIONS } from '../constants';
import { Language } from '../types';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  lang: Language;
}

export const DestinationsPage: React.FC<Props> = ({ lang }) => {
  return (
    <div className="bg-dark">
      {/* Intro Section */}
      <div className="pt-32 pb-20 bg-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <span className="text-primary text-xs font-bold uppercase tracking-[0.2em] block mb-4">The Collection</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-6">
            A Mosaic of Worlds
          </h1>
          <p className="text-gray-600 text-xl font-light leading-relaxed">
            Madagascar is not just an island; it is a mini-continent. From the limestone cathedrals of the west to the vanilla-scented shores of the north, explore our curated regions.
          </p>
        </div>
      </div>

      {/* Stacked Parallax Sections */}
      <div>
        {DESTINATIONS.map((dest, index) => (
          <div key={dest.id} className="relative h-screen flex items-center overflow-hidden">
            {/* Background Image - Fixed/Parallax Effect */}
            <div 
              className="absolute inset-0 z-0"
              style={{ 
                  backgroundImage: `url(${dest.image})`, 
                  backgroundSize: 'cover', 
                  backgroundPosition: 'center',
                  backgroundAttachment: 'fixed' // Simple parallax
              }}
            >
               <div className="absolute inset-0 bg-black/30"></div>
            </div>

            {/* Floating Glass Caption Box */}
            <div className={`container mx-auto px-6 relative z-10 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className="bg-white/90 backdrop-blur-md p-10 md:p-16 max-w-xl shadow-2xl border-l-4 border-primary">
                    <span className="text-primary text-xs font-bold uppercase tracking-[0.2em] block mb-4">
                        {dest.shortDesc[lang.toLowerCase() as 'en' | 'fr' | 'de']}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
                        {dest.name}
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed mb-8">
                        {dest.fullDesc[lang.toLowerCase() as 'en' | 'fr' | 'de']}
                    </p>
                    <Link to="/contact" className="inline-flex items-center text-secondary font-bold uppercase tracking-widest text-xs hover:text-primary transition-colors group">
                        Explore This Region <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <section className="py-32 bg-secondary text-white text-center">
        <div className="container mx-auto px-6">
            <h2 className="text-4xl font-serif font-bold mb-8">Not sure which region fits you?</h2>
            <Link 
            to="/contact" 
            className="bg-primary text-white px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-primary transition-colors shadow-xl"
            >
            Speak with a Specialist
            </Link>
        </div>
      </section>
    </div>
  );
};
