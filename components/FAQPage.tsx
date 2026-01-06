import React from 'react';
import { Link } from 'react-router-dom';

export const FAQPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-serif font-bold text-secondary mb-16 text-center">Frequent Enquiries</h1>

        <div className="flex flex-col md:flex-row gap-20">
            {/* Sticky Sidebar */}
            <div className="md:w-1/3">
                <div className="sticky top-32 space-y-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Topics</p>
                    <ul className="space-y-4 font-serif text-xl text-secondary">
                        <li className="font-bold text-primary cursor-pointer">Safety & Security</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">Seasonality</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">Investment</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">Who is this for?</li>
                    </ul>
                    <div className="pt-12">
                         <Link to="/contact" className="text-xs font-bold uppercase tracking-widest text-secondary border-b border-secondary pb-1 hover:text-primary hover:border-primary transition-colors">
                             Ask a Different Question
                         </Link>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="md:w-2/3 space-y-20">
                <div id="safety">
                    <h3 className="text-3xl font-serif font-bold text-secondary mb-6">Is Madagascar safe?</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Like many developing nations, Madagascar has areas that require caution. However, our itineraries operate within a secure, vetted ecosystem. We utilize private aviation to bypass insecure roads and only partner with lodges that have robust security measures.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        You are accompanied by our professional guides and drivers at all times during transfers, ensuring a seamless and secure experience.
                    </p>
                </div>

                <div id="seasonality">
                    <h3 className="text-3xl font-serif font-bold text-secondary mb-6">When is the best time to visit?</h3>
                    <p className="text-gray-600 leading-relaxed">
                        <strong>April to December</strong> is generally the best window.
                    </p>
                    <ul className="mt-4 space-y-2 text-gray-600 list-disc pl-5">
                        <li><strong>April - June:</strong> Lush landscapes after the rains, fewer crowds.</li>
                        <li><strong>July - September:</strong> Whale watching season and cool, dry weather.</li>
                        <li><strong>October - November:</strong> Baby lemurs and birds, warmer temperatures.</li>
                    </ul>
                    <p className="text-gray-600 leading-relaxed mt-4">
                        We generally advise against travel in January through March due to cyclone season in the east and north.
                    </p>
                </div>

                <div id="pricing">
                    <h3 className="text-3xl font-serif font-bold text-secondary mb-6">What is the investment?</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        True luxury in Madagascar requires significant logistics (private planes, private boats).
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Our bespoke journeys typically start at <strong>$8,000 - $10,000 USD per person</strong> for a 10-12 day itinerary, excluding international flights. This ensures the highest standard of accommodation, private transport, and guiding.
                    </p>
                </div>

                 <div id="who">
                    <h3 className="text-3xl font-serif font-bold text-secondary mb-6">Who is this for?</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Our journeys are designed for travelers who seek <strong>quiet luxury</strong> and <strong>authentic connection</strong> over glitz. 
                    </p>
                    <p className="text-gray-600 leading-relaxed mt-4">
                        Madagascar is an adventure destination. Even with the best logistics, "island time" is real. Patience, curiosity, and a sense of wonder are the best things you can pack.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
