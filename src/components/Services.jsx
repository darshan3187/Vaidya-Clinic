import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Zap, ShieldCheck, Activity, HeartPulse, Award } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const ServiceCard = ({ icon: Icon, title, description, tags, popular }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -8 }}
    className="relative bg-white p-8 rounded-[2rem] shadow-lg border border-slate-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden group transition-all duration-500 ease-out"
  >
    {popular && (
      <div className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
        Most Popular
      </div>
    )}
    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
      <Icon size={32} />
    </div>
    <h3 className="text-2xl font-bold mb-4 text-secondary-dark">{title}</h3>
    <p className="text-slate-600 mb-6 leading-relaxed">
      {description}
    </p>
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <span key={tag} className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-500 rounded-full">
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-surface">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Our Specialized Services" 
          subtitle="Comprehensive healthcare solutions tailored to your body's unique requirements, combining natural healing with modern science."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <ServiceCard 
            icon={Droplets}
            title="Classical Homeopathy"
            description="Individualized treatment protocols for chronic diseases, skin conditions, and respiratory issues with zero side effects."
            tags={['Skin Care', 'Chronic Pain', 'Allergies']}
            popular={false}
          />
          <ServiceCard 
            icon={Zap}
            title="Men's Sexual Wellness"
            description="Expert care for ED and Premature Ejaculation using medically-sound, high-impact therapies in a confidential environment."
            tags={['ED Therapy', 'Confidence', 'PME']}
            popular={true}
          />
          <ServiceCard 
            icon={ShieldCheck}
            title="P-Shot (Priapus Shot)"
            description="State-of-the-art regenerative therapy using your own plasma to enhance performance and rejuvenate cellular health."
            tags={['Regenerative', 'PRP', 'Advanced']}
            popular={false}
          />
          <ServiceCard 
            icon={Activity}
            title="Lifestyle Nutrition"
            description="Customized diet plans focusing on nutritional balance without extreme restrictions. Manage weight and diabetes effectively."
            tags={['Non-Restrictive', 'Weight Loss', 'Diabetes']}
            popular={false}
          />
          <ServiceCard 
            icon={HeartPulse}
            title="Acute Care Management"
            description="Rapid and effective homeopathic response to acute illnesses like Dengue, Fever, and Viral Infections."
            tags={['Dengue Care', 'Immunity', 'Rapid Recovery']}
            popular={false}
          />
          <ServiceCard 
            icon={Award}
            title="Body Detoxification"
            description="Holistic detox programs to eliminate toxins, improve skin glow, and boost overall energy levels naturally."
            tags={['Natural', 'Vitality', 'Clear Skin']}
            popular={false}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
