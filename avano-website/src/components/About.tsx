import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Building, Star } from 'lucide-react';

// Defined outside the component so objects are never re-created on render
const features = [
  {
    icon: <ChefHat className="w-8 h-8 text-primary mb-4" />,
    title: "Authentic Asian Fusion",
    description: "A masterful blend of Thai, Japanese, Chinese, and Korean culinary traditions.",
  },
  {
    icon: <Building className="w-8 h-8 text-primary mb-4" />,
    title: "Rooftop Dining Experience",
    description: "Elevated dining on Level 9 of Safura Tower with stunning views of Dhanmondi.",
  },
  {
    icon: <Star className="w-8 h-8 text-primary mb-4" />,
    title: "4.8★ Rated",
    description: "Loved by over 2,800 guests. Dhaka's discerning diners choose AVANO.",
  },
];

const About = memo(function About() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background motif */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAiPjwvcmVjdD4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiNjOWE5NmUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -inset-4 border border-primary/20 translate-x-4 translate-y-4" />
              <img
                src="/about-interior.png"
                alt="AVANO upscale restaurant interior"
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[3/4] object-cover relative z-10 shadow-2xl"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
              Where culinary borders dissolve
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed font-light mb-12">
              <p>
                AVANO is an upscale Asian fusion dining destination born from a passion for authentic-yet-innovative flavours. We believe that the finest culinary experiences happen at the intersection of traditions.
              </p>
              <p>
                Situated on Level 9 of Safura Tower, our candlelit rooftop setting feels like stepping into a luxury lounge in Tokyo, offering a sanctuary for date nights, corporate outings, and family celebrations in the heart of Dhaka.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex flex-col items-start"
                >
                  {feature.icon}
                  <h3 className="text-foreground font-serif text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default About;
