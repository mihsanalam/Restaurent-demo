import React, { memo } from 'react';
import { motion } from 'framer-motion';

// Static data outside component
const images = [
  { src: '/gallery-sushi.png',    alt: 'Premium sushi platter' },
  { src: '/gallery-ramen.png',    alt: 'Steaming gourmet ramen bowl' },
  { src: '/gallery-interior.png', alt: 'Luxury corner booth' },
  { src: '/gallery-dimsum.png',   alt: 'Artisanal dim sum' },
  { src: '/gallery-kbbq.png',     alt: 'Korean BBQ wagyu' },
  { src: '/gallery-cocktail.png', alt: 'Craft cocktail' },
];

const Gallery = memo(function Gallery() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Atmosphere &amp; Craft</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A glimpse into the AVANO experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                <span className="text-white font-serif tracking-widest text-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">VIEW</span>
              </div>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Gallery;
