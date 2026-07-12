import { motion } from "framer-motion";
import { Star, Quote, ExternalLink } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      name: "Ahmed S.",
      text: "The best pizza I've had in Dhaka, hands down! The crust is perfectly baked and the toppings are generous. The creamy pasta is also a must-try. 10/10.",
      date: "2 weeks ago",
      initials: "AS"
    },
    {
      name: "Nusrat J.",
      text: "Amazing food and great portion sizes. The BBQ Wings are phenomenal. Staff is super friendly and the place has a great vibe. Highly recommended!",
      date: "1 month ago",
      initials: "NJ"
    },
    {
      name: "Tahmid R.",
      text: "Little Italy never disappoints! We ordered the Nasi Goreng and the Four Season pizza. Both were absolutely delicious. It's our go-to spot on Zoo Road.",
      date: "3 weeks ago",
      initials: "TR"
    }
  ];

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="kicker mx-auto">Testimonials</span>
          <h2 className="text-5xl md:text-6xl font-black text-foreground mb-10 leading-[1.1]">
            Don't Just Take <br className="hidden md:block"/>
            <span className="font-serif italic text-primary font-normal">Our Word</span> For It
          </h2>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-6 bg-card border border-border/80 px-8 py-4 rounded-full premium-shadow"
          >
            <div className="flex flex-col items-end border-r border-border pr-6">
              <span className="text-4xl font-black text-foreground leading-none mb-1">5.0</span>
              <div className="flex text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-foreground text-lg">Google Reviews</span>
              <span className="font-medium text-muted-foreground">Based on 680+ ratings</span>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="bg-card/80 backdrop-blur-sm border border-border/60 p-8 md:p-10 rounded-[2rem] relative flex flex-col hover:premium-shadow transition-shadow duration-300 group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex text-amber-500 mb-6 gap-1">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              
              <p className="text-foreground/80 font-medium leading-relaxed mb-8 flex-1 text-lg">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold font-display shrink-0">
                  {review.initials}
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">{review.name}</h4>
                  <span className="text-sm text-muted-foreground font-medium">{review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.google.com/maps/search/?api=1&query=Little+Italy+Bangladesh,25,+Nasim+Tower,+29+Zoo+Road,+Dhaka+1216"
            target="_blank"
            rel="norenoopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline underline-offset-4 tracking-wide"
          >
            Read all 680 reviews on Google
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
