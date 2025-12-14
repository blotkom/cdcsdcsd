import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Facebook, Share2 } from 'lucide-react';

export const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert("Message sent (simulation)");
  };

  return (
    <footer id="contact" className="bg-[#020617] pt-24 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-tech font-bold text-white mb-6">Let's Connect</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Whether you have questions about our services, want to discuss collaboration opportunities, or need assistance, we’re here to help.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-tech">EMAIL US</p>
                  <a href="mailto:fouda@compumacy.com" className="text-white hover:text-brand-primary transition-colors text-lg">fouda@compumacy.com</a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
                  <MapPin />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-tech">LOCATION</p>
                  <p className="text-white text-lg">Giza, Egypt</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex space-x-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-primary hover:text-brand-dark text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-primary hover:text-brand-dark text-white transition-all">
                <Share2 size={20} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-white/5 p-8 rounded-2xl border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-tech text-gray-400 mb-2">YOUR NAME</label>
                <input 
                  type="text" 
                  className="w-full bg-brand-dark/50 border border-white/10 rounded-lg p-4 text-white focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all"
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={e => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-tech text-gray-400 mb-2">YOUR EMAIL</label>
                <input 
                  type="email" 
                  className="w-full bg-brand-dark/50 border border-white/10 rounded-lg p-4 text-white focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all"
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-tech text-gray-400 mb-2">SUBJECT</label>
                <input 
                  type="text" 
                  className="w-full bg-brand-dark/50 border border-white/10 rounded-lg p-4 text-white focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all"
                  placeholder="Collaboration Inquiry"
                  value={formState.subject}
                  onChange={e => setFormState({...formState, subject: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-tech text-gray-400 mb-2">MESSAGE</label>
                <textarea 
                  rows={4}
                  className="w-full bg-brand-dark/50 border border-white/10 rounded-lg p-4 text-white focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all"
                  placeholder="How can we help you?"
                  value={formState.message}
                  onChange={e => setFormState({...formState, message: e.target.value})}
                />
              </div>
              <button type="submit" className="w-full bg-brand-primary hover:bg-cyan-400 text-brand-dark font-bold font-tech py-4 rounded-lg transition-all flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-tech">
          <p>compumacy.com © 2025. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
