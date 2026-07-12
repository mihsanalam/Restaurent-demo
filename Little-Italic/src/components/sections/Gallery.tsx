import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const images = [
  { src: "/images/gallery-1.jpg", alt: "Cheesy loaded pizza close-up" },
  { src: "/images/gallery-2.jpg", alt: "Creamy baked chicken pasta" },
  { src: "/images/gallery-3.jpg", alt: "Crispy BBQ chicken wings" },
  { src: "/images/gallery-4.jpg", alt: "Fried chicken platter" },
  { src: "/images/gallery-5.jpg", alt: "French fries and wedges" },
  { src: "/images/gallery-6.jpg", alt: "Creamy mushroom soup" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-32 bg-card border-t border-b border-border/30 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="kicker">Visual Menu</span>
            <h2 className="text-5xl md:text-6xl font-black text-foreground mb-6 leading-[1.1]">
              Feast Your <span className="font-serif italic text-primary font-normal">Eyes</span>
            </h2>
            <p className="text-lg text-muted-foreground font-medium max-w-xl leading-relaxed">
              A sneak peek at what's waiting for you. Warning: viewing may cause extreme hunger.
            </p>
          </div>
          <div className="shrink-0 hidden md:block">
            <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center p-4">
              <img src="/images/logo.png" alt="Mascot" className="w-full h-full object-contain opacity-80" />
            </div>
          </div>
        </div>

        {/* Masonry-style subtle grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer bg-muted border border-border/50 ${
                i === 0 || i === 3 ? "md:col-span-2 md:aspect-[2/1] aspect-square" : "aspect-square"
              }`}
              onClick={() => setSelectedImage(img.src)}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white"
                >
                  <ZoomIn className="w-8 h-8" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 p-3 hover:bg-white/10 hover:text-white rounded-full transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={selectedImage}
              alt="Enlarged gallery image"
              className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
