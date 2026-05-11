import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Star } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative w-full"
          >
            <div className="relative z-10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=1000" 
                alt="Dr. Shyam Vaidya" 
                className="w-full aspect-square md:aspect-[4/5] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-primary p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl z-20 hidden sm:block">
              <div className="text-white text-center">
                <div className="text-3xl md:text-4xl font-bold mb-1">12+</div>
                <div className="text-xs md:text-sm font-medium opacity-80">Years Experience</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-primary font-bold tracking-widest uppercase mb-4 block text-sm">Meet the Specialist</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary-dark mb-6 md:mb-8 leading-tight">
              Dr. Shyam Vaidya: A Pioneer in Holistic Recovery
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              At Vaidya Clinic, we don't just treat symptoms; we restore life. Dr. Shyam Vaidya brings a decade of expertise in Homeopathy and Lifestyle Medicine, focusing on the root cause of ailments.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                'Accurate Diagnostic Precision',
                'Personalized Homeopathy Plans',
                'Advanced P-Shot Therapy',
                'Sustainable Lifestyle Shifts',
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="font-semibold text-secondary-dark">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200 shrink-0">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Patient" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex text-accent">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-sm font-bold text-secondary-dark">4.9/5 Average Rating</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
