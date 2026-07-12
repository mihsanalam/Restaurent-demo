import { motion, useScroll, useTransform } from "framer-motion";
import { Star, ChevronRight } from "lucide-react";
import { useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const img1Y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const img2Y = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);

  return (
    <section 
      ref={ref} 
      id="home" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-background flex items-center min-h-[90vh]"
    >
      {/* Subtle Noise Texture overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none mix-blend-overlay" 
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' 
        }} 
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="flex flex-col items-start pt-8 lg:pt-0 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 bg-card shadow-sm border border-border px-4 py-2 rounded-full mb-8"
            >
              <div className="flex text-amber-500 drop-shadow-sm">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="flex items-center gap-2 border-l border-border pl-3">
                <span className="text-sm font-bold text-foreground">5.0</span>
                <span className="text-sm font-medium text-muted-foreground">Google Reviews (680)</span>
              </div>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-[5rem] lg:text-[5.5rem] xl:text-[6.5rem] font-black text-foreground leading-[0.95] tracking-tight mb-8"
            >
              Handcrafted <br />
              <span className="text-primary font-serif italic tracking-normal font-normal relative inline-block mt-2">
                Happiness.
                {/* Decorative swash underline element */}
                <svg className="absolute w-full h-auto -bottom-2 sm:-bottom-4 left-0 text-primary/20 pointer-events-none" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 15C45.5 4.5 132.5 -3.5 198 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-xl text-muted-foreground font-medium mb-10 max-w-xl leading-relaxed"
            >
              Serving up fresh, handcrafted pizza, pasta, and comfort food right in the heart of Dhaka. Bold flavors, big portions, and neighborhood energy.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/8801775131542?text=Hi%20Little%20Italy%2C%20I%27d%20like%20to%20place%20an%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-primary/25 hover:bg-primary/90 flex items-center justify-center gap-2 group transition-all w-full sm:w-auto"
              >
                Order on WhatsApp
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#menu"
                className="bg-transparent text-foreground border-2 border-border/80 hover:border-foreground/30 hover:bg-foreground/5 px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center transition-all w-full sm:w-auto"
              >
                View Menu
              </motion.a>
            </motion.div>
          </div>

          {/* Right Side: Imagery */}
          <div className="relative w-full flex justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="relative w-full max-w-[460px] aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
              
              {/* Decorative Blur / Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/15 dark:bg-primary/10 blur-[80px] rounded-full z-0 pointer-events-none" />

              {/* Main Image */}
              <motion.div 
                style={{ y: img1Y }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 right-0 w-[85%] h-[90%] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl z-10 border-[8px] border-background"
              >
                <img 
                  src="/images/hero-banner.jpg" 
                  alt="Appetizing spread of Little Italy pizza and pasta" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 rounded-[1.5rem] sm:rounded-[2.5rem] ring-1 ring-inset ring-black/10 dark:ring-white/10 pointer-events-none" />
              </motion.div>

              {/* Overlapping Secondary Image */}
              <motion.div 
                style={{ y: img2Y }}
                initial={{ opacity: 0, x: -30, y: 30 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-0 w-[55%] aspect-square rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-2xl z-20 border-[8px] border-background"
              >
                <img 
                  src="/images/gallery-2.jpg" 
                  alt="Fresh handcrafted pasta" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 rounded-[1rem] sm:rounded-[1.5rem] ring-1 ring-inset ring-black/10 dark:ring-white/10 pointer-events-none" />
              </motion.div>

              {/* Subtle Logo Watermark */}
              <motion.div
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 0.04, rotate: 0, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                className="absolute -right-16 -top-16 w-64 h-64 pointer-events-none mix-blend-multiply dark:mix-blend-screen hidden lg:block z-0"
              >
                <img 
                  src="/images/logo.png" 
                  alt="" 
                  className="w-full h-full object-contain grayscale"
                />
              </motion.div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
