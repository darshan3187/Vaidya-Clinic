import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Counter from './ui/Counter';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-64 md:pb-40 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Vaidya Clinic Interior"
          className="w-full h-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-secondary-dark/60 bg-noise" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-primary-light uppercase tracking-[0.2em] text-sm font-bold mb-4">
              Excellence in Holistic Medicine
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Redefining Health with a <span className="text-primary-light">Holistic Approach</span>
            </h1>
            <p className="text-lg md:text-2xl text-white/80 mb-8 md:mb-10 leading-relaxed max-w-2xl mx-auto">
              Experience precision care at Vaidya Clinic. Specialized in Homeopathy, Lifestyle Medicine, and advanced treatments for Men's Sexual Health.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-primary text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-primary-light hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
                onClick={() => document.getElementById('contact').scrollIntoView()}
              >
                Start Your Journey <ArrowRight size={20} />
              </motion.button>
              <motion.button
                className="bg-transparent text-white border border-white/20 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-white/5 hover:border-white/40 hover:-translate-y-1 transition-all duration-300"
                onClick={() => document.getElementById('services').scrollIntoView()}
              >
                Explore Services
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="absolute bottom-0 left-0 w-full border-t border-white/10 py-10 z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Successful Cases', value: '1000', suffix: '+' },
              { label: 'Patient Rating', value: '4.9', suffix: '/5' },
              { label: 'Years Excellence', value: '12', suffix: '+' },
              { label: 'Expert Doctors', value: '3', suffix: '' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="text-center"
              >
                <div className="text-2xl md:text-4xl font-bold text-white mb-1">
                  <Counter value={stat.value} />{stat.suffix}
                </div>
                <div className="text-xs md:text-sm text-white/50 font-semibold uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
