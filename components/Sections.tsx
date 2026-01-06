import React from 'react';
import { Star, Feather, CheckCircle, ArrowRight } from 'lucide-react';
import { TEXTS, REVIEWS, EXPERIENCES } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface SectionProps {
  lang: Language;
}

export const Hero: React.FC<SectionProps> = ({ lang }) => (
  <header className="relative h-screen flex items-center justify-center overflow-hidden">
    {/* Background Image */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 transform scale-105"
      style={{ backgroundImage: `url('https://picsum.photos/1920/1080?random=10')` }} 
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-secondary/90"></div>
    </div>

    <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
      <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 drop-shadow-2xl leading-tight">
        {TEXTS.heroTitle[lang.toLowerCase() as 'en']}
      </h1>
      <p className="text-lg md:text-2xl text-accent mb-12 font-light tracking-wide max-w-3xl mx-auto">
        {TEXTS.heroSubtitle[lang.toLowerCase() as 'en']}
      </p>
      <div className="flex justify-center">
        <Link to="/contact" className="bg-primary hover:bg-red-800 text-white font-bold py-4 px-12 rounded-none uppercase tracking-widest text-sm transition-all shadow-xl border border-transparent hover:border-white/20">
           {TEXTS.ctaBook[lang.toLowerCase() as 'en']}
        </Link>
      </div>
    </div>
  </header>
);

export const TheContext: React.FC = () => (
    <section className="py-32 bg-secondary text-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
            <span className="text-primary text-xs font-bold uppercase tracking-[0.3em] block mb-6">The Challenge</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight text-accent">
                Madagascar is wild, untamed, and notoriously difficult to navigate.
            </h2>
            <p className="text-xl text-gray-300 font-light leading-relaxed mb-12">
                Bad roads, unreliable domestic flights, and remote locations can turn a dream trip into a logistical nightmare. 
                <strong className="text-white font-medium block mt-4">We are the bridge.</strong>
                We replace uncertainty with private aviation, seamless transfers, and exclusive access to the island's hidden sanctuaries.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-8 text-sm uppercase tracking-widest font-bold text-accent/80">
                <span className="flex items-center justify-center"><CheckCircle size={16} className="mr-2 text-primary" /> Private Charter Flights</span>
                <span className="flex items-center justify-center"><CheckCircle size={16} className="mr-2 text-primary" /> Vetted Luxury Lodges</span>
                <span className="flex items-center justify-center"><CheckCircle size={16} className="mr-2 text-primary" /> 24/7 Concierge Support</span>
            </div>
        </div>
    </section>
);

export const ExperiencePillars: React.FC<SectionProps> = ({ lang }) => (
  <section className="py-32 bg-light">
    <div className="container mx-auto px-6">
        <div className="text-center mb-20">
             <h2 className="text-4xl font-serif font-bold text-secondary">The Eighth Continent</h2>
             <p className="text-gray-500 mt-4 uppercase tracking-widest text-xs">Curated by Lémur & Lux</p>
        </div>
      
      {/* Asymmetric Magazine Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-auto md:h-[600px]">
        
        {/* Large Vertical Pillar */}
        <div className="relative group overflow-hidden h-[400px] md:h-full cursor-pointer">
             <img src={EXPERIENCES[0].image} alt="Wildlife" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-75 group-hover:brightness-90" />
             <div className="absolute bottom-0 left-0 p-8 md:p-12">
                 <h3 className="text-3xl font-serif font-bold text-white mb-2">{EXPERIENCES[0].title[lang.toLowerCase() as 'en']}</h3>
                 <p className="text-accent text-sm md:text-base font-light opacity-90">{EXPERIENCES[0].description[lang.toLowerCase() as 'en']}</p>
             </div>
        </div>

        {/* Stacked Pillars */}
        <div className="flex flex-col gap-8 h-full">
             <div className="relative group overflow-hidden flex-1 cursor-pointer">
                <img src={EXPERIENCES[1].image} alt="Coastal" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-75 group-hover:brightness-90" />
                <div className="absolute bottom-0 left-0 p-8">
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">{EXPERIENCES[1].title[lang.toLowerCase() as 'en']}</h3>
                </div>
             </div>
             <div className="relative group overflow-hidden flex-1 cursor-pointer">
                <img src={EXPERIENCES[2].image} alt="Aerial" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-75 group-hover:brightness-90" />
                <div className="absolute bottom-0 left-0 p-8">
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">{EXPERIENCES[2].title[lang.toLowerCase() as 'en']}</h3>
                </div>
             </div>
        </div>
      </div>
      
      <div className="text-center mt-12">
          <Link to="/experiences" className="text-primary border-b border-primary pb-1 text-xs font-bold uppercase tracking-widest hover:text-secondary hover:border-secondary transition-colors">Discover All Experiences</Link>
      </div>
    </div>
  </section>
);

export const SocialProof: React.FC = () => (
  <section className="py-24 bg-white border-t border-gray-100">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
          <Feather className="mx-auto mb-4 text-primary" size={24} />
          <h2 className="text-3xl font-serif font-bold text-secondary">Trusted by the Discerning</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
        {REVIEWS.map((review) => (
          <div key={review.id} className="text-center group hover:-translate-y-2 transition-transform duration-500 p-6 bg-gray-50/50">
            <div className="flex justify-center text-primary mb-4">
               {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="text-lg italic font-serif leading-relaxed text-gray-600 mb-6">"{review.text}"</p>
            <h4 className="font-bold text-xs tracking-widest uppercase text-secondary">{review.name}</h4>
          </div>
        ))}
      </div>
      
      {/* Logos */}
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 mt-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="text-xl font-serif font-bold">Condé Nast</span>
          <span className="text-xl font-serif font-bold">VOGUE</span>
          <span className="text-xl font-serif font-bold">AFAR</span>
          <span className="text-xl font-serif font-bold">Travel+Leisure</span>
      </div>
    </div>
  </section>
);

export const HomeConversion: React.FC = () => (
    <section className="py-32 bg-primary text-white text-center">
        <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Ready to explore?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-12 text-lg">
                Let us design a journey that transcends the ordinary.
            </p>
            <Link to="/contact" className="bg-white text-primary px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-secondary hover:text-white transition-colors shadow-2xl">
                Start Planning
            </Link>
        </div>
    </section>
);
