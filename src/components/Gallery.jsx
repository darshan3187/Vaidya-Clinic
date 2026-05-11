import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';

const Gallery = () => {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      alt: "Clinic Interior"
    },
    {
      src: "https://images.unsplash.com/photo-1550831107-1553da8c8464?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      alt: "Holistic Medicine and Natural Remedies"
    },
    {
      src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      alt: "Patient Consultation and Care"
    },
    {
      src: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      alt: "Advanced Clinic Facilities"
    }
  ];

  return (
    <section id="gallery" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Clinic Overview" 
          subtitle="Experience a healing environment designed for comfort, confidentiality, and state-of-the-art holistic care."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {images.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg group"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
