import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Instagram, CheckCircle2, Calendar } from 'lucide-react';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('');

  const handleFormSubmit = () => {
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus(''), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:w-2/5"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary-dark mb-6 md:mb-8">Get In Touch</h2>
            <p className="text-base md:text-lg text-slate-600 mb-8 md:mb-12">
              Have questions or ready to book your first consultation? Reach out to us through any of these channels or visit our clinic in Ahmedabad.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer" onClick={() => window.open('https://maps.app.goo.gl/mEGC8n1iRbPMvZZTA')}>
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <MapPin size={28} />
                </div>
                <div>
                  <div className="font-bold text-lg text-secondary-dark mb-1">Our Location</div>
                  <div className="text-slate-600 leading-relaxed">
                    <div className="block">Shop 10, Dharti Saket Icon, Alok Rd, opp. Felicia 2,</div>
                    <div className="block">Rannapark, Shastrinagar, Ahmedabad, 380063</div>
                  </div>
                </div>
              </div>

              <a href="tel:+916355014117" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Phone size={28} />
                </div>
                <div>
                  <div className="font-bold text-lg text-secondary-dark mb-1">Phone Number</div>
                  <div className="text-slate-600 text-xl font-medium">+91 63550 14117</div>
                </div>
              </a>

              <a href="https://www.instagram.com/dr.svaidya" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Instagram size={28} />
                </div>
                <div>
                  <div className="font-bold text-lg text-secondary-dark mb-1">Instagram</div>
                  <div className="text-slate-600 text-xl font-medium">@dr.svaidya</div>
                </div>
              </a>
            </div>

            <div className="mt-12 rounded-[2rem] overflow-hidden shadow-2xl h-64 border-4 border-slate-50">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.123!2d72.5458!3d23.0617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAzJzQyLjEiTiA3MsKwMzInNDQuOSJF!5e0!3m2!1sen!2sin!4v1715420000000!5m2!1sen!2sin" 
                className="w-full h-full border-0 transition-all duration-700" 
                title="Location Map"
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:w-3/5 bg-slate-50 p-6 sm:p-10 md:p-16 rounded-[2.5rem] md:rounded-[3rem] shadow-sm border border-slate-100"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-secondary-dark">Request an Appointment</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <input type="text" placeholder="Full Name" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
              <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
              <select className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none">
                <option>Classical Homeopathy</option>
                <option>Men's Sexual Health</option>
                <option>P-Shot Therapy</option>
                <option>Lifestyle Nutrition</option>
              </select>
            </div>

            <textarea rows="4" placeholder="Your Message" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none mb-10"></textarea>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleFormSubmit}
              disabled={formStatus !== ''}
              className={`w-full py-5 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1 ${
                formStatus === 'success' ? 'bg-green-500 text-white shadow-green-500/20 hover:shadow-green-500/40' : 'bg-primary hover:bg-primary-light text-white shadow-primary/20 hover:shadow-primary/40'
              }`}
            >
              {formStatus === 'sending' ? 'Sending...' : 
               formStatus === 'success' ? <><CheckCircle2 /> Request Sent!</> : 
               <><Calendar size={20} /> Request Appointment</>}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
