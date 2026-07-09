import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Maximize2, X } from "lucide-react";

// Importing the generated images
import gal1 from "@/assets/gallery-1.png";
import gal2 from "@/assets/gallery-2.png";
import gal3 from "@/assets/gallery-3.png";
import gal4 from "@/assets/gallery-4.png";

const images = [
  { src: "/hero.jpg", alt: "Nongor Rooftop Night View", span: "md:col-span-2 md:row-span-2" },
  { src: gal1, alt: "Night rooftop garden lounge", span: "md:col-span-1 md:row-span-1" },
  { src: gal2, alt: "Amber lit garden seating", span: "md:col-span-1 md:row-span-2" },
  { src: gal3, alt: "Glowing lantern and mocktail", span: "md:col-span-1 md:row-span-1" },
  { src: gal4, alt: "Botanical rooftop over city", span: "md:col-span-2 md:row-span-1" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
                The Space
              </h2>
              <p className="text-muted-foreground max-w-lg">
                Explore our lush botanical rooftop. Every corner is designed for intimacy, wrapped in warm amber light.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${img.span}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(img.src)}
              data-testid={`gallery-image-${index}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${img.src})` }}
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <div className="bg-background/30 backdrop-blur-md p-3 rounded-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Maximize2 className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] w-full h-[95vh] p-0 bg-transparent border-none flex flex-col justify-center items-center shadow-none">
          <DialogTitle className="sr-only">Image view</DialogTitle>
          <DialogDescription className="sr-only">Full screen view of rooftop image</DialogDescription>
          
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 p-2 bg-background/50 hover:bg-background/80 backdrop-blur-sm rounded-full text-foreground transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="Gallery full view" 
              className="max-w-full max-h-full object-contain rounded-md"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
