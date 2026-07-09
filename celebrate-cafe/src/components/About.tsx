import { motion } from "framer-motion";
import { Users, PartyPopper, MessageSquareHeart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const features = [
    {
      icon: PartyPopper,
      title: "Perfect for Celebrations",
      description: "From birthdays to anniversaries, we set the stage for your special moments with festive setups."
    },
    {
      icon: Users,
      title: "Family & Group Friendly",
      description: "Spacious seating and a menu that appeals to all ages makes us the ideal spot for group gatherings."
    },
    {
      icon: MessageSquareHeart,
      title: "Loved by 600+ Reviewers",
      description: "Our community loves us for our warm service, great food, and welcoming atmosphere."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6 text-foreground">
              Your Local Spot for <span className="text-primary">Joy & Good Food</span>
            </h2>
            {/* PLACEHOLDER - replace with real data */}
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Welcome to Celebrate Cafe & Restaurant! We're that cozy neighborhood spot in Mirpur where friends catch up over coffee, families enjoy hearty weekend meals, and every small victory becomes a reason to celebrate. 
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe great food tastes even better when shared with people you love. Whether you're dropping by for a quick snack or booking a table for a surprise birthday, our doors are always open and our tables are ready.
            </p>
          </motion.div>

          <div className="grid gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="bg-secondary/20 p-3 rounded-xl text-secondary">
                      <feature.icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
