import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Instagram, Mail, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary-dark bg-noise pt-24 pb-12 text-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                <HeartPulse size={24} />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                VAIDYA<span className="text-primary-light">CLINIC</span>
              </span>
            </div>
            <p className="text-white/50 leading-relaxed mb-8">
              Leading the way in holistic healthcare through a synergy of Homeopathy, Lifestyle Medicine, and advanced regenerative therapies.
            </p>
            <div className="flex gap-4">
              {[Instagram, Mail, MapPin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href={i === 0 ? "https://www.instagram.com/dr.svaidya" : "#"}
                  target={i === 0 ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, color: '#14b8a6' }}
                  className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/70 transition-all border border-white/10"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/50">
              {['Home', 'About', 'Services', 'Pricing', 'Testimonials', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-primary-light transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Specialties</h4>
            <ul className="space-y-4 text-white/50">
              {['Classical Homeopathy', "Men's Sexual Health", 'P-Shot (PRP)', 'Lifestyle Coaching', 'Dengue Management'].map(link => (
                <li key={link} className="hover:text-primary-light cursor-pointer transition-colors">{link}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Newsletter</h4>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              Stay updated with Dr. Shyam Vaidya’s health tips and clinic updates.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 pr-12 focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 w-10 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary-dark transition-all">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/30 text-sm">
            © {new Date().getFullYear()} Vaidya Clinic. All rights reserved.
          </div>
          <div className="flex gap-8 text-white/30 text-sm">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
