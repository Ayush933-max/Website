import React from 'react';
import { Link } from 'react-router-dom';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="bg-[#F9F7F2] min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6 text-center mb-24">
         <h1 className="text-5xl font-serif font-bold text-secondary mb-6">The Process</h1>
         <p className="text-gray-500 max-w-2xl mx-auto">We replace the complexity of planning with a seamless, collaborative design process.</p>
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2 hidden md:block"></div>

          {/* Step 1 */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-32 relative group">
              <div className="md:w-5/12 text-right order-2 md:order-1 pr-0 md:pr-12">
                  <h3 className="text-3xl font-serif font-bold text-secondary mb-4">The Vision</h3>
                  <p className="text-gray-600 leading-relaxed">
                      It begins with a conversation. We discuss your style, your pace, and your dreams. Do you prefer dawn patrols for wildlife or sunset cocktails on a private deck?
                  </p>
              </div>
              <div className="md:w-2/12 flex justify-center order-1 md:order-2 mb-8 md:mb-0 relative z-10">
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center font-serif text-xl font-bold shadow-xl border-4 border-[#F9F7F2]">01</div>
              </div>
              <div className="md:w-5/12 order-3 pl-0 md:pl-12 opacity-50 font-serif text-9xl text-gray-200 font-bold select-none absolute md:relative right-0 md:right-auto -z-10 top-0">
                  Vision
              </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-32 relative group">
               <div className="md:w-5/12 text-left order-2 md:order-3 pl-0 md:pl-12">
                  <h3 className="text-3xl font-serif font-bold text-secondary mb-4">The Curation</h3>
                  <p className="text-gray-600 leading-relaxed">
                      We craft a preliminary proposal. We refine the logistics, secure the best rooms, and arrange private charters. Every detail is polished until it fits you perfectly.
                  </p>
              </div>
              <div className="md:w-2/12 flex justify-center order-1 md:order-2 mb-8 md:mb-0 relative z-10">
                  <div className="w-16 h-16 bg-white text-secondary border-2 border-secondary rounded-full flex items-center justify-center font-serif text-xl font-bold shadow-xl">02</div>
              </div>
               <div className="md:w-5/12 text-right order-3 md:order-1 pr-0 md:pr-12 opacity-50 font-serif text-9xl text-gray-200 font-bold select-none absolute md:relative left-0 md:left-auto -z-10 top-0">
                  Design
              </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col md:flex-row justify-between items-center relative group">
              <div className="md:w-5/12 text-right order-2 md:order-1 pr-0 md:pr-12">
                  <h3 className="text-3xl font-serif font-bold text-secondary mb-4">The Voyage</h3>
                  <p className="text-gray-600 leading-relaxed">
                      You arrive. We handle the rest. From VIP airport assistance to 24/7 concierge support, you are never alone (unless you want to be).
                  </p>
              </div>
              <div className="md:w-2/12 flex justify-center order-1 md:order-2 mb-8 md:mb-0 relative z-10">
                  <div className="w-16 h-16 bg-white text-secondary border-2 border-secondary rounded-full flex items-center justify-center font-serif text-xl font-bold shadow-xl">03</div>
              </div>
               <div className="md:w-5/12 order-3 pl-0 md:pl-12 opacity-50 font-serif text-9xl text-gray-200 font-bold select-none absolute md:relative right-0 md:right-auto -z-10 top-0">
                  Travel
              </div>
          </div>
      </div>

      <div className="text-center mt-32">
          <Link to="/contact" className="bg-secondary text-white px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary transition-colors shadow-xl">
              Start Step 1
          </Link>
      </div>
    </div>
  );
};
