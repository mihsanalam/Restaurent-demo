import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Farhan Ahmed",
    text: "The best rooftop experience in Mirpur. The greenhouse structure with the string lights at night makes you feel like you're not even in Dhaka anymore. Perfect for a quiet dinner.",
    rating: 5,
    time: "2 weeks ago"
  },
  {
    name: "Sadia Rahman",
    text: "Absolutely stunning ambiance! The plants, the fountain, the gentle breeze. The food was great but the vibe is what makes me want to come back again and again.",
    rating: 5,
    time: "1 month ago"
  },
  {
    name: "Tanvir Hossain",
    text: "A hidden gem in section 12. Great place to hang out with friends. The open sky seating is fantastic on a good weather day. Highly recommend booking in advance.",
    rating: 4,
    time: "3 weeks ago"
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-background relative border-y border-border/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Guest Stories
            </h2>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <span className="font-medium text-lg ml-2">4.6</span>
              <span className="text-muted-foreground">/ 5 average rating</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button variant="outline" asChild className="border-border hover:bg-card">
              <a href="https://maps.google.com/?q=Nongor+Rooftop+Mirpur+Dhaka" target="_blank" rel="noopener noreferrer">
                See all 1,324 reviews on Google
              </a>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="bg-card border border-border/50 p-8 rounded-2xl relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < review.rating ? 'fill-secondary text-secondary' : 'fill-muted text-muted'}`} 
                  />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6 font-light">
                "{review.text}"
                {/* PLACEHOLDER - replace with dynamic reviews if API added */}
              </p>
              <div className="mt-auto flex justify-between items-end border-t border-border/30 pt-4">
                <span className="font-medium text-foreground">{review.name}</span>
                <span className="text-xs text-muted-foreground">{review.time}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
