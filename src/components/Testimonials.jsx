import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dhairya Purohit",
      text: "Dr. Vaidya is exceptional. When I was down with Dengue, his accurate diagnosis and homeopathic support helped me recover much faster than expected. Truly grateful for his care.",
      role: "Patient"
    },
    {
      name: "Meenal Patel",
      text: "The lifestyle diet plan is a game changer. I never felt restricted and yet saw significant health improvements. His holistic approach is what Ahmedabad needed.",
      role: "Lifestyle Client"
    },
    {
      name: "James K.",
      text: "Highly professional and confidential care for men's health issues. The P-Shot therapy was explained clearly and the results have been incredible for my confidence.",
      role: "Wellness Patient"
    }
  ];

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary-dark text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          light 
          title="Real Stories, Real Healing" 
          subtitle="Hear from our patients who have transformed their lives through Dr. Shyam Vaidya's personalized care."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/10 relative"
            >
              <div className="flex text-accent mb-6">
                {[1,2,3,4,5].map(s => <Star key={s} size={18} fill="currentColor" />)}
              </div>
              <p className="text-xl italic text-white/80 mb-8 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-sm text-primary-light">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
