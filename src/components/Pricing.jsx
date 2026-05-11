import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const Pricing = () => {
  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Transparent Consultation Plans" 
          subtitle="Invest in your long-term health with our straightforward, value-driven pricing models."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Basic */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl border border-slate-200 flex flex-col"
          >
            <h3 className="text-xl font-bold mb-2">Initial Consultation</h3>
            <div className="text-4xl font-extrabold mb-6">₹500<span className="text-lg font-normal text-slate-400">/visit</span></div>
            <ul className="space-y-4 mb-10 flex-grow">
              {['Detailed Case Analysis', '30-Minute Expert Review', 'Root Cause Diagnosis', 'Digital Health Record'].map(f => (
                <li key={f} className="flex gap-3 text-slate-600 items-center">
                  <CheckCircle2 size={18} className="text-primary shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button 
              className="w-full py-4 rounded-2xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300"
              onClick={() => document.getElementById('contact').scrollIntoView()}
            >
              Book Basic
            </button>
          </motion.div>

          {/* Standard - Featured */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1.05 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl bg-secondary-dark text-white flex flex-col shadow-2xl relative z-10 ring-4 ring-primary/20"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
              Recommended
            </div>
            <h3 className="text-xl font-bold mb-2">Holistic Package</h3>
            <div className="text-4xl font-extrabold mb-6 text-primary-light">₹2,500<span className="text-lg font-normal opacity-50">/3 months</span></div>
            <ul className="space-y-4 mb-10 flex-grow">
              {['Monthly Follow-ups', 'Unlimited Chat Support', 'Custom Diet Charts', 'Medicine Home Delivery', 'Priority Bookings'].map(f => (
                <li key={f} className="flex gap-3 text-white/80 items-center">
                  <CheckCircle2 size={18} className="text-primary-light shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button 
              className="w-full py-4 rounded-2xl bg-primary text-white font-bold hover:bg-primary-light hover:shadow-primary/40 shadow-lg hover:-translate-y-1 transition-all duration-300"
              onClick={() => document.getElementById('contact').scrollIntoView()}
            >
              Choose Holistic
            </button>
          </motion.div>

          {/* Premium */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl border border-slate-200 flex flex-col"
          >
            <h3 className="text-xl font-bold mb-2">Specialized P-Shot</h3>
            <div className="text-4xl font-extrabold mb-6">--<span className="text-lg font-normal text-slate-400">/Package</span></div>
            <ul className="space-y-4 mb-10 flex-grow">
              {['Advanced PRP Therapy', 'Expert Clinical Session', 'Performance Assessment', 'Follow-up Monitoring', 'Full Privacy'].map(f => (
                <li key={f} className="flex gap-3 text-slate-600 items-center">
                  <CheckCircle2 size={18} className="text-primary shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button 
              className="w-full py-4 rounded-2xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300"
              onClick={() => document.getElementById('contact').scrollIntoView()}
            >
              Enquire Now
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
