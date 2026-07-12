import { motion } from "framer-motion";
import { Star, Pizza, Flame, ChefHat, Award } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <Award className="w-7 h-7 text-amber-500" />,
      title: "Top Rated in Dhaka",
      desc: "Proud to hold a 5.0★ rating from 680 happy guests on Google."
    },
    {
      icon: <ChefHat className="w-7 h-7 text-primary" />,
      title: "Handcrafted Every Order",
      desc: "Fresh dough, rich sauces, and premium ingredients prepped daily."
    },
    {
      icon: <Flame className="w-7 h-7 text-orange-500" />,
      title: "Bold Flavors",
      desc: "From classic Margherita to spicy Mexican platters, we serve comfort."
    }
  ];

  return (
    <section id="about" className="py-32 bg-card relative z-10 border-b border-border/30 overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div>
              <span className="kicker">Our Story</span>
              <h2 className="text-5xl md:text-6xl font-black text-foreground leading-[1.1]">
                Your Neighborhood <br/>
                <span className="font-serif italic text-primary font-normal">Pizza Joint</span>
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Little Italy Bangladesh brings the bold, comforting flavors of Italian-American cuisine right to Zoo Road, Dhaka. We started with a simple mission: make genuinely good food that brings people together.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you're craving a cheesy slice of pie, a hearty bowl of pasta, or some crispy wings, we handcraft every order with passion and a whole lot of flavor. 
            </p>
            
            <div className="pt-6 flex items-center gap-6 border-t border-border/50">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center shrink-0 border border-border">
                <img src="/images/logo.png" alt="Little Italy Mascot" className="w-10 h-10 object-contain" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground uppercase tracking-widest mb-1">
                  Established for the love of food
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">5.0 Google Rating</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6 relative">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
                className="flex gap-6 p-8 rounded-3xl bg-background border border-border/60 hover:border-primary/20 hover:premium-shadow transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-muted group-hover:bg-primary/5 transition-colors flex items-center justify-center shrink-0 mt-1">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3 font-display tracking-tight">{item.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
            
            <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-amber-500/10 rounded-full blur-[60px] pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
