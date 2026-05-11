import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, light = false }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-center mb-16"
  >
    <h2 className={`text-4xl md:text-5xl font-extrabold mb-4 ${light ? 'text-white' : 'text-secondary-dark'}`}>
      {title}
    </h2>
    <div className={`h-1.5 w-24 mx-auto bg-primary rounded-full mb-6`}></div>
    <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-white/70' : 'text-slate-600'}`}>
      {subtitle}
    </p>
  </motion.div>
);

export default SectionHeading;
