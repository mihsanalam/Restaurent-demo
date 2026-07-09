import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Tariq R.",
    text: "The best Asian fusion in Dhaka, hands down. The Miso Black Cod was perfectly cooked, and the rooftop ambiance is incredible for a date night. Will definitely be coming back.",
    date: "2 weeks ago"
  },
  {
    name: "Sarah M.",
    text: "Stunning decor and top-notch service. The Truffle Wagyu Gyoza is a must-try. Finally a place in Dhanmondi that offers a true premium dining experience.",
    date: "1 month ago"
  },
  {
    name: "Fahim K.",
    text: "We hosted a corporate dinner here and everything was flawless. The sushi platter was fresh, beautifully presented, and the staff was extremely attentive.",
    date: "3 months ago"
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4 space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-primary fill-primary" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Guest Experiences</h2>
          <p className="text-muted-foreground">
            {/* PLACEHOLDER */}
            A glimpse into what our guests have to say.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black/20 p-8 border border-white/5 relative"
            >
              <div className="text-primary font-serif text-5xl absolute top-4 left-4 opacity-20">"</div>
              <div className="relative z-10">
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
                <div className="flex justify-between items-center border-t border-white/5 pt-4">
                  <span className="font-serif text-foreground">{review.name}</span>
                  <span className="text-xs text-muted-foreground/60">{review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps/search/AVANO+Asian+Fusion+Restaurant+Dhanmondi+Dhaka"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm text-primary hover:text-primary/80 transition-colors uppercase tracking-widest font-medium"
          >
            See all 2,818 reviews on Google
            <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
