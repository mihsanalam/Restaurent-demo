import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background z-10" />
        {/* Regular <img> instead of motion.img — the Ken-Burns pan is a CSS animation
            so we avoid framer-motion taking control of the LCP element */}
        <img
          src="/hero-bg.png"
          alt="Asian fusion culinary spread"
          className="w-full h-full object-cover hero-zoom"
          fetchPriority="high"
          decoding="sync"
        />
      </div>

      <div className="container relative z-20 mx-auto px-4 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 inline-flex items-center space-x-2 bg-black/40 backdrop-blur-sm border border-primary/30 px-4 py-1.5 rounded-full"
        >
          <Star className="w-4 h-4 text-primary fill-primary" />
          <span className="text-sm font-medium text-white">★ 4.8 &nbsp;—&nbsp; 2,818 Google Reviews</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground mb-6 tracking-tight leading-tight"
        >
          Asian Fusion,<br />
          <span className="text-primary italic">Elevated</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light tracking-wide"
        >
          Rooftop dining above Dhanmondi — where Tokyo meets Bangkok.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 py-6 text-base min-w-[200px]">
            <a href="#reservation">Reserve a Table</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-primary/50 text-primary hover:bg-primary/10 rounded-none px-8 py-6 text-base min-w-[200px]">
            <a href="https://wa.me/8801898876666?text=Hi%20AVANO%2C%20I%27d%20like%20to%20place%20an%20order" target="_blank" rel="noopener noreferrer">
              Order via WhatsApp
            </a>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-primary" />
        </motion.div>
      </motion.div>
    </div>
  );
}
