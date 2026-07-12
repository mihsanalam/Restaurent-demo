import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Flame } from "lucide-react";
import { menuData } from "@/data/menu";

export function Menu() {
  const [activeTab, setActiveTab] = useState(menuData[0].id);

  return (
    <section id="menu" className="py-32 bg-background relative">
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="kicker mx-auto">Our Offerings</span>
          <h2 className="text-5xl md:text-6xl font-black text-foreground mb-6">
            The <span className="font-serif italic text-primary font-normal">Menu</span>
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground font-medium">
            Handcrafted fresh every day. All prices are in TK and inclusive of VAT.
          </p>
        </div>

        {/* Category Tabs: wraps to multiple rows on mobile so every category stays visible without hidden scroll */}
        <div className="flex flex-wrap justify-center gap-2.5 md:gap-3 mb-12 px-2">
          {menuData.map((category) => {
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`relative whitespace-nowrap px-5 py-2.5 md:px-8 md:py-3.5 rounded-full font-bold text-xs md:text-sm tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-primary-foreground"
                    : "text-foreground hover:bg-muted/80 bg-card border border-border shadow-sm"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full shadow-[0_4px_12px_rgba(200,20,40,0.2)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <div className="max-w-5xl mx-auto min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid md:grid-cols-2 gap-6"
            >
              {menuData
                .find((c) => c.id === activeTab)
                ?.items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group bg-card/60 backdrop-blur-sm border border-border/60 p-6 md:p-8 rounded-3xl transition-all duration-300 hover:premium-shadow hover:border-primary/20 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4 mb-3">
                        <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors font-display tracking-tight">
                          {item.name}
                        </h3>
                        <div className="text-base sm:text-lg md:text-2xl font-serif italic text-primary sm:shrink-0 font-medium">
                          {item.price}
                        </div>
                      </div>
                      <p className="text-muted-foreground font-medium text-sm md:text-base leading-relaxed mb-4">
                        {item.desc}
                      </p>
                    </div>
                    
                    <div className="flex gap-2 mt-auto">
                      {item.featured && (
                        <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200/50 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50 text-xs font-bold px-2.5 py-1 rounded-md">
                          <Camera className="w-3.5 h-3.5" /> Featured
                        </span>
                      )}
                      {item.spicy && (
                        <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200/50 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/50 text-xs font-bold px-2.5 py-1 rounded-md">
                          <Flame className="w-3.5 h-3.5" /> Spicy
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="text-center mt-20">
          <div className="inline-flex items-center gap-4 text-sm font-bold text-muted-foreground uppercase tracking-[0.2em]">
            <span className="h-[1px] w-8 bg-border"></span>
            All prices are inclusive of VAT
            <span className="h-[1px] w-8 bg-border"></span>
          </div>
        </div>
      </div>
    </section>
  );
}
