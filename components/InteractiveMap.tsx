import React from 'react';
import { DESTINATIONS } from '../constants';
import { Language } from '../types';

interface MapProps {
  onSelect: (id: string) => void;
  lang: Language;
}

export const InteractiveMap: React.FC<MapProps> = ({ onSelect, lang }) => {
  return (
    <div className="relative w-full h-[600px] bg-[#F9F7F2] overflow-hidden border border-accent/20 flex items-center justify-center">
        {/* Abstract representation of Madagascar Map */}
        <div className="relative w-[300px] h-[550px]">
            {/* Silhouette */}
            <svg viewBox="0 0 300 600" className="w-full h-full drop-shadow-2xl filter">
                {/* Shadow/Outline */}
                <path 
                    d="M160,20 C180,30 220,80 230,150 C240,220 230,300 200,400 C180,480 150,550 120,580 C100,600 80,550 70,500 C60,450 50,400 60,300 C70,200 100,100 130,50 Z" 
                    fill="#F3E5AB" 
                    className="opacity-50"
                />
                {/* Main Shape */}
                <path 
                    d="M150,30 C170,40 210,90 220,160 C230,230 220,310 190,410 C170,490 140,560 110,590 C90,610 70,560 60,510 C50,460 40,410 50,310 C60,210 90,110 120,60 Z" 
                    fill="#1B3022" 
                    stroke="#A52A2A"
                    strokeWidth="1"
                />
            </svg>

            {/* Pins */}
            {DESTINATIONS.map((dest) => (
                <div 
                    key={dest.id}
                    className="absolute cursor-pointer group"
                    style={{ left: `${dest.coordinates.x}%`, top: `${dest.coordinates.y}%` }}
                    onClick={() => onSelect(dest.id)}
                >
                    <div className="relative">
                        <span className="flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-primary border border-white"></span>
                        </span>
                        
                        {/* Tooltip */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-3 hidden group-hover:block w-40 bg-white text-center p-3 shadow-xl z-10 border-t-2 border-primary">
                            <p className="font-serif font-bold text-secondary text-sm">{dest.name}</p>
                            <p className="text-gray-500 text-[10px] mt-1 uppercase tracking-wide">{dest.shortDesc[lang.toLowerCase() as 'en'|'fr'|'de']}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="absolute bottom-8 left-8 bg-white/90 p-6 backdrop-blur-sm max-w-xs shadow-lg border-l-4 border-primary">
            <h4 className="font-serif font-bold text-secondary mb-2 text-lg">Interactive Expedition Map</h4>
            <p className="text-xs text-gray-600 leading-relaxed">Hover over the regions to discover the jewels of the Red Island.</p>
        </div>
    </div>
  );
};