import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(20_14%_15%/0.85)] via-[hsl(20_14%_15%/0.7)] to-[hsl(20_14%_15%/0.4)]"></div>
      </div>

      {/* Confetti Dots Decoration */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 8 + 4 + 'px',
              height: Math.random() * 8 + 4 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              backgroundColor: ['#F97316', '#FBBF24', '#34D399', '#38BDF8'][Math.floor(Math.random() * 4)],
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-6"
          >
            <Star className="text-yellow-400 fill-yellow-400" size={16} />
            <span className="text-white font-medium text-sm">4.2 — 617 Google Reviews</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            Good Food, <br className="hidden md:block" />
            Good People, <br className="hidden md:block" />
            <span className="text-primary">Something to Celebrate</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-lg leading-relaxed"
          >
            Casual dining & celebrations in Pallabi, Mirpur, Dhaka. Your neighborhood spot for moments that matter.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button size="lg" className="text-base h-14 px-8 rounded-xl shadow-xl shadow-primary/20" asChild>
              <a href="#party-bookings">Book a Table</a>
            </Button>
            <Button size="lg" variant="outline" className="text-base h-14 px-8 rounded-xl bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-md" asChild>
              <a href="https://wa.me/8801825655656?text=Hi%20Celebrate%20Cafe%2C%20I'd%20like%20to%20book%20a%20table" target="_blank" rel="noreferrer">
                Message on WhatsApp
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
