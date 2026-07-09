import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, Anchor } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const whatsappLink = "https://wa.me/8801896288665?text=Hi%20Nongor%2C%20I%27d%20like%20to%20reserve%20a%20table";

  const scrollToExperience = () => {
    document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={ref} className="relative h-[100dvh] w-full overflow-hidden flex items-end justify-center pb-24 md:pb-32">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('/hero.jpg')`, backgroundPosition: "center top" }}
        />
        {/* Minimal dark scrim — just enough for text legibility, no heavy fading */}
        <div className="absolute inset-0 bg-black/30 z-10" />
      </motion.div>

      {/* Content — bottom-aligned, left-leaning on desktop */}
      <motion.div
        className="relative z-20 w-full container mx-auto px-4 md:px-8 flex flex-col items-start"
        style={{ opacity }}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
      >
        {/* Logo */}
        <motion.div
          className="mb-4 hidden md:block"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <img
            src="/logo.jpg"
            alt="Nongor Logo"
            className="h-16 w-16 md:h-20 md:w-20 rounded-full object-cover border-2 border-amber-400/40 shadow-xl"
          />
        </motion.div>

        {/* Eyebrow label */}
        <div className="flex items-center gap-2 mb-5">
          <span className="h-px w-8 bg-amber-400/70" />
          <span className="text-xs font-medium tracking-[0.25em] uppercase text-amber-300/90">
            Rooftop Garden · Mirpur 12 · Dhaka
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-5 drop-shadow-lg max-w-3xl tracking-tight leading-[1.05]">
          Drop Anchor.<br />
          <span className="text-amber-400 italic">Stay Awhile.</span>
        </h1>

        <p className="text-base md:text-lg text-white/75 max-w-xl mb-9 font-light tracking-wide leading-relaxed">
          A botanical escape glowing above the city. String lights, open sky, and the quiet hum of a garden in the clouds.
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
          <Button
            asChild
            size="lg"
            className="text-base h-13 px-8 bg-amber-500 text-white hover:bg-amber-400 hover:shadow-[0_0_24px_rgba(245,158,11,0.55)] transition-all duration-300 border-none rounded-full"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" data-testid="button-reserve-hero">
              Reserve Your Evening
            </a>
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-base h-13 px-6 text-white/80 hover:text-white hover:bg-white/10 transition-all rounded-full"
            onClick={scrollToExperience}
            data-testid="button-explore-hero"
          >
            Explore the Space
          </Button>
        </div>

        {/* Rating pill */}
        <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm py-2 px-4 rounded-full border border-white/20">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-sm font-semibold text-white/90">4.6</span>
          <span className="text-sm text-white/55 font-normal">· 1,324 Google reviews</span>
        </div>
      </motion.div>

      {/* Subtle scroll cue */}
      <motion.div
        className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-1 text-foreground/30"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
      >
        <Anchor className="h-4 w-4" />
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
      </motion.div>
    </div>
  );
}
