import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Facebook, Instagram } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-0 relative bg-muted">
      <div className="grid lg:grid-cols-2">
        {/* Contact Info */}
        <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-8 text-foreground">
              Come <span className="text-primary">Visit Us</span>
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-full h-fit text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-muted-foreground">House 191, Road No. 10, Pallabi,<br/>Mirpur, Dhaka 1216</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="bg-secondary/20 p-3 rounded-full h-fit text-secondary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                  {/* PLACEHOLDER - confirm hours */}
                  <p className="text-muted-foreground">11:00 AM – 11:00 PM<br/>7 days a week</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-full h-fit text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <a href="tel:01825655656" className="text-primary hover:underline font-medium text-lg">01825655656</a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-border/50">
              <h4 className="font-bold mb-4">Follow us for updates</h4>
              <div className="flex gap-4">
                <a href="#" className="bg-background hover:bg-primary hover:text-white p-3 rounded-full text-muted-foreground transition-colors shadow-sm">
                  <Facebook size={20} />
                </a>
                <a href="#" className="bg-background hover:bg-primary hover:text-white p-3 rounded-full text-muted-foreground transition-colors shadow-sm">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <div className="h-[400px] lg:h-auto min-h-[400px]">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4491.007020840737!2d90.367992!3d23.8244914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c131b1e2e71b%3A0x7f258db3c2be96e!2sCelebrate%20Cafe%20%26%20Restaurant%20(Pallabi%2C%20Mirpur)!5e1!3m2!1sen!2sbd!4v1783521049712!5m2!1sen!2sbd" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale-[20%] contrast-[90%]" // Adds a subtle warm, desaturated effect to fit the theme
          ></iframe>
        </div>
      </div>
    </section>
  );
}
