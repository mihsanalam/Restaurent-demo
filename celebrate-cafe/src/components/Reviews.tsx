import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Reviews() {
  // PLACEHOLDER - replace with real reviews if needed
  const reviews = [
    {
      name: "Rafiq Ahmed",
      rating: 5,
      text: "Awesome place for hanging out with friends. The BBQ burger was really good, and the environment is very relaxing. Highly recommended!",
      date: "2 weeks ago"
    },
    {
      name: "Nusrat Jahan",
      rating: 4,
      text: "Celebrated my sister's birthday here. They arranged the table so beautifully! Food was tasty, especially the pasta. A bit crowded on weekends though.",
      date: "1 month ago"
    },
    {
      name: "Tanvir Hassan",
      rating: 5,
      text: "Best local cafe in Pallabi right now. Great prices, friendly staff, and the cold coffee is perfect for summer afternoons.",
      date: "3 months ago"
    },
    {
      name: "Priya Das",
      rating: 4,
      text: "Nice cozy vibe. We ordered the mixed platter and some drinks. Good value for money and perfect for small get-togethers.",
      date: "4 months ago"
    }
  ];

  return (
    <section id="reviews" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-muted transform -skew-y-3 origin-top-left z-0"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4 text-foreground">
              What Our Guests <span className="text-primary">Say</span>
            </h2>
            <p className="text-muted-foreground">
              Don't just take our word for it. Here's what the Mirpur community thinks about Celebrate.
            </p>
          </motion.div>
          
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="https://www.google.com/maps/search/Celebrate+Cafe+Restaurant+Pallabi+Mirpur+Dhaka" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            See all 617 reviews on Google
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full border-border/50 hover:shadow-md transition-shadow bg-card">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < review.rating ? "fill-current" : "text-muted-foreground/30"} />
                    ))}
                  </div>
                  <p className="text-muted-foreground flex-grow mb-6 italic">"{review.text}"</p>
                  <div className="mt-auto">
                    <h4 className="font-bold text-foreground">{review.name}</h4>
                    <span className="text-sm text-muted-foreground/70">{review.date}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
