import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Facebook, Instagram } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="kicker">Visit Us</span>
            <h2 className="text-5xl md:text-6xl font-black text-foreground mb-10 leading-[1.1]">
              Come Grab a <span className="font-serif italic text-primary font-normal">Slice</span>
            </h2>

            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 font-display">Location</h3>
                  <p className="text-muted-foreground font-medium text-lg leading-relaxed">
                    25, Nasim Tower, 29 Zoo Road<br />
                    Dhaka 1216
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors">
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 font-display">Call & WhatsApp</h3>
                  <a href="tel:01775131542" className="text-muted-foreground hover:text-primary font-medium text-lg block transition-colors">
                    01775131542
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 font-display">Opening Hours</h3>
                  <p className="text-muted-foreground font-medium text-lg">
                    12:00 PM — 11:00 PM daily
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-14 flex gap-4">
              <a href="#" className="w-14 h-14 rounded-full bg-card border border-border text-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md">
                <Facebook className="w-6 h-6 fill-current" />
              </a>
              <a href="#" className="w-14 h-14 rounded-full bg-card border border-border text-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-border/30 premium-shadow"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58396.8468151998!2d90.3469902504368!3d23.825605957845223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c1ca6d29dadb%3A0x69129cf9f3a33cf8!2sLittle%20Italy%20Bangladesh!5e0!3m2!1sen!2sbd!4v1783701146820!5m2!1sen!2sbd" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Little Italy Location Map"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
