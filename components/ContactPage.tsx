import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export const ContactPage: React.FC = () => {
    const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('success');
    };

    return (
        <div className="bg-[#F9F7F2] min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                        {/* Contact Info */}
                        <div className="space-y-12">
                            <div>
                                <span className="text-primary text-xs font-bold uppercase tracking-[0.2em] block mb-4">Concierge Services</span>
                                <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-8">Begin Your<br/>Journey</h1>
                                <p className="text-gray-600 text-lg font-light leading-relaxed max-w-md">
                                    Whether you are ready to book or simply dreaming of the Red Island, our travel designers are at your disposal.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-start space-x-6 group cursor-pointer">
                                    <div className="text-primary mt-1">
                                        <Phone size={24} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-serif text-xl text-secondary mb-1">Direct Line</h4>
                                        <p className="text-gray-500 font-light">+261 34 00 000 00</p>
                                        <span className="text-xs text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Call Now</span>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-6 group cursor-pointer">
                                    <div className="text-primary mt-1">
                                        <Mail size={24} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-serif text-xl text-secondary mb-1">Email</h4>
                                        <p className="text-gray-500 font-light">concierge@lemurlux.com</p>
                                        <span className="text-xs text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Write to us</span>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-6">
                                    <div className="text-primary mt-1">
                                        <MapPin size={24} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-serif text-xl text-secondary mb-1">Headquarters</h4>
                                        <p className="text-gray-500 font-light">
                                            123 Independence Avenue<br />
                                            Antananarivo 101, Madagascar
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-white p-10 md:p-14 shadow-2xl shadow-secondary/5 border-t-4 border-primary relative">
                             {formStatus === 'success' ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                                    <div className="mb-6 text-primary">
                                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                        </svg>
                                    </div>
                                    <h3 className="text-3xl font-serif text-secondary mb-4">Request Received</h3>
                                    <p className="text-gray-500 font-light mb-8">Our concierge team will review your inquiry and contact you within 24 hours.</p>
                                    <button onClick={() => setFormStatus('idle')} className="text-primary text-xs font-bold uppercase tracking-widest hover:text-secondary transition-colors">
                                        Send Another Request
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="group">
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-primary transition-colors">First Name</label>
                                            <input type="text" required className="w-full border-b border-gray-200 py-2 text-secondary focus:outline-none focus:border-primary transition-colors bg-transparent" />
                                        </div>
                                        <div className="group">
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Last Name</label>
                                            <input type="text" required className="w-full border-b border-gray-200 py-2 text-secondary focus:outline-none focus:border-primary transition-colors bg-transparent" />
                                        </div>
                                    </div>

                                    <div className="group">
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Email Address</label>
                                        <input type="email" required className="w-full border-b border-gray-200 py-2 text-secondary focus:outline-none focus:border-primary transition-colors bg-transparent" />
                                    </div>

                                    <div className="group">
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Area of Interest</label>
                                        <select className="w-full border-b border-gray-200 py-2 text-secondary focus:outline-none focus:border-primary transition-colors bg-transparent cursor-pointer">
                                            <option>Bespoke Journey Planning</option>
                                            <option>Private Charter Services</option>
                                            <option>Partnership Inquiry</option>
                                            <option>Press & Media</option>
                                        </select>
                                    </div>

                                    <div className="group">
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Tell us about your vision</label>
                                        <textarea rows={4} className="w-full border-b border-gray-200 py-2 text-secondary focus:outline-none focus:border-primary transition-colors bg-transparent resize-none"></textarea>
                                    </div>

                                    <div className="pt-6">
                                        <button type="submit" className="w-full bg-secondary text-white py-4 px-8 text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors duration-500 flex justify-between items-center group">
                                            <span>Send Request</span>
                                            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}