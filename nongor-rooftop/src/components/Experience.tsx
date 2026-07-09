import { motion } from "framer-motion";
import { Leaf, Moon, Heart, Star } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Open-Sky Garden Seating",
    description: "Breathe. Surrounded by lush plants, creeping vines, and earthy clay accents under the wide open sky."
  },
  {
    icon: Moon,
    title: "Golden-Hour & Night Ambiance",
    description: "As the sun sets, our signature string lights and glowing arched greenhouse turn the space into a warm, amber-lit sanctuary."
  },
  {
    icon: Heart,
    title: "Perfect for Dates & Small Celebrations",
    description: "An unhurried, intimate atmosphere designed for conversation, connection, and creating memories above the city."
  },
  {
    icon: Star,
    title: "Loved by 1,300+ Guests",
    description: "Rated 4.6★ by our community. We pride ourselves on delivering an experience that feels both premium and deeply rooted."
  }
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute -left-32 top-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -right-32 bottom-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
            A Sensory Escape
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            Leave the noise of Dhaka below. Here, the elements converge—the rustle of <span className="text-primary font-medium">grass</span>, the grounded feel of <span className="text-primary font-medium">earth</span> and <span className="text-primary font-medium">clay</span>, the soft murmur of the <span className="text-primary font-medium">fountain</span>. Breathe in the <span className="text-primary font-medium">life</span> around you and anchor yourself in the present moment under the <span className="text-primary font-medium">sky</span>.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/30 transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center mb-6 border border-border group-hover:border-secondary/50 group-hover:bg-secondary/10 transition-colors">
                <feature.icon className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
