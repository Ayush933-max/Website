import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Instagram, Phone, Mail, MapPin, Globe, MessageCircle } from 'lucide-react';
import { Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (lang: Language) => void;
}

export const Navbar: React.FC<{ lang: Language; setLang: (l: Language) => void }> = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', path: '/destinations' },
    { name: 'Experiences', path: '/experiences' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className={`text-3xl font-serif font-bold tracking-tight ${scrolled ? 'text-primary' : 'text-white'}`}>
          Lémur <span className={`text-2xl italic font-light ${scrolled ? 'text-secondary' : 'text-accent'}`}>&</span> Lux
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-xs uppercase tracking-widest font-medium hover:text-action transition-colors ${scrolled ? 'text-secondary' : 'text-white'} ${location.pathname === link.path ? 'text-action' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="relative group ml-4">
            <button className={`flex items-center space-x-1 text-xs font-bold ${scrolled ? 'text-secondary' : 'text-white'}`}>
              <Globe size={14} />
              <span>{lang}</span>
            </button>
            <div className="absolute right-0 mt-2 w-24 bg-white rounded-none border border-gray-100 shadow-xl hidden group-hover:block overflow-hidden">
              {Object.values(Language).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="block w-full text-left px-4 py-3 text-xs text-secondary hover:bg-accent/20"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <Link to="/contact" className="bg-primary text-white px-6 py-3 rounded-none font-bold text-xs uppercase tracking-widest hover:bg-secondary transition-colors duration-300 shadow-lg">
            Start Planning
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className={`md:hidden ${scrolled ? 'text-primary' : 'text-white'}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white fixed inset-0 z-40 flex flex-col items-center justify-center space-y-8">
           <button className="absolute top-6 right-6 text-secondary" onClick={() => setIsOpen(false)}>
              <X size={32} />
           </button>
          <Link to="/" onClick={() => setIsOpen(false)} className="text-2xl font-serif text-secondary hover:text-primary">Home</Link>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-serif text-secondary hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-2xl font-serif text-primary font-bold">Start Planning</Link>
          <div className="flex space-x-6 pt-8">
             {Object.values(Language).map((l) => (
                <button key={l} onClick={() => { setLang(l); setIsOpen(false); }} className={`text-lg font-bold ${lang === l ? 'text-primary' : 'text-gray-400'}`}>
                  {l}
                </button>
              ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10 border-t border-accent/10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-3xl font-serif font-bold mb-6 text-accent">Lémur & Lux</h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Bridging the gap between raw adventure and refined comfort. We are 100% Malagasy-led, dedicated to sustainable luxury.
          </p>
          <div className="flex space-x-4">
            <Facebook className="hover:text-action cursor-pointer transition-colors" size={20} />
            <Instagram className="hover:text-action cursor-pointer transition-colors" size={20} />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-accent">Quick Links</h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
            <li><Link to="/experiences" className="hover:text-white transition-colors">Experiences</Link></li>
            <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-accent">Contact</h4>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 text-action" /> 
                <span>123 Independence Ave,<br/>Antananarivo, Madagascar</span>
            </li>
            <li className="flex items-center space-x-3">
                <Phone size={18} className="text-action" /> 
                <span>+261 34 00 000 00</span>
            </li>
            <li className="flex items-center space-x-3">
                <Mail size={18} className="text-action" /> 
                <span>concierge@lemurlux.com</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-accent">Join the Inner Circle</h4>
          <p className="text-gray-300 text-sm mb-4">Receive exclusive seasonal offers and our 2026 Travel Guide.</p>
          <div className="flex flex-col space-y-3">
            <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-accent transition-colors" />
            <button className="bg-primary hover:bg-red-900 text-white px-4 py-3 font-bold uppercase tracking-wider text-xs transition-colors">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 mt-16 pt-8 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} Lémur & Lux. Proud Member of Eco-Tourism Association.
      </div>
    </footer>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children, lang, setLang }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-light text-secondary">
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      {/* Floating Concierge Button */}
      <a 
        href="https://wa.me/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
};