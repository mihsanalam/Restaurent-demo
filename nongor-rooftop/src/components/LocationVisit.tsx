import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LocationVisit() {
  return (
    <section className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Find Your Anchor
          </h2>
          <p className="text-muted-foreground">Join us in the sky above Mirpur 12.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div 
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">Address</h3>
                <p className="text-muted-foreground leading-relaxed">
                  12, Nur Islam Mollah Avenue,<br />
                  Holding No. 5, Shujaat Nagar,<br />
                  Mirpur 12, Bus Stand,<br />
                  Dhaka 1216
                </p>
                <Button variant="link" className="px-0 mt-2 text-secondary h-auto hover:text-secondary/80" asChild>
                  <a href="https://maps.google.com/?q=12+Nur+Islam+Mollah+Avenue+Mirpur+12+Dhaka" target="_blank" rel="noopener noreferrer">
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">Contact</h3>
                <p className="text-muted-foreground mb-2">01896288665</p>
                <Button variant="outline" size="sm" asChild className="border-border hover:bg-background">
                  <a href="tel:+8801896288665">Call Now</a>
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">Hours</h3>
                {/* PLACEHOLDER - replace with real dynamic hours if needed */}
                <p className="text-muted-foreground">Everyday: 4:00 PM – 12:00 AM</p>
              </div>
            </div>
            
            <div className="bg-background/50 border border-border/50 p-4 rounded-xl flex gap-3 items-start mt-6">
              <Info className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                Please note that as a rooftop garden, our open-air seating availability may be affected by extreme weather conditions.
              </p>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-7 h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden border border-border shadow-lg"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.735703250098!2d90.36387889999999!3d23.8279956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c126f6238b0b%3A0xc26b8daef3e27f58!2zTm9uZ29yIC0g4Kao4KeL4KaZ4KeN4KaX4KawIFJvb2Z0b3A!5e0!3m2!1sen!2sbd!4v1783522606050!5m2!1sen!2sbd"
              width="100%" 
              height="100%" 
              style={{ border: 0 }}
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
              title="Nongor Rooftop Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
