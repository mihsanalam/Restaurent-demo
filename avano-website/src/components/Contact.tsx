import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

const locations = [
  {
    label: "Dhanmondi",
    name: "Imperial Amin Ahmed Centre",
    address: "House #54, Road #10/A, Shat Masjid Road",
    area: "Dhanmondi, Dhaka 1209, Bangladesh",
    floor: "5th Floor (Lift 4)",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.0319344279624!2d90.37162540000001!3d23.7462406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf5ac4929eff%3A0x2998d216c78031bf!2sAVANO%20Dhanmondi%20-%20Asian%20Fusion%20Restaurant!5e0!3m2!1sbn!2sbd!4v1783522338232!5m2!1sbn!2sbd",
  },
  {
    label: "Mirpur",
    name: "Safura Tower",
    address: "House #45, Rd No. 7, Mirpur 12",
    area: "Dhaka 1216, Bangladesh",
    floor: "Floor 9 (Lift 8)",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.7571649765823!2d90.3643999!3d23.8272327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c1abe2b30415%3A0x1a968dea1b5a672c!2sAVANO%20-%20Asian%20Fusion%20Restaurant!5e0!3m2!1sen!2sbd!4v1783522063575!5m2!1sen!2sbd",
  },
];

export default function Contact() {
  const [active, setActive] = useState(0);
  const loc = locations[active];

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Visit Us</h2>
          <p className="text-muted-foreground">Two locations across Dhaka — come find us.</p>
        </motion.div>

        {/* Location toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex border border-white/10">
            {locations.map((l, i) => (
              <button
                key={i}
                data-testid={`button-location-${l.label}`}
                onClick={() => setActive(i)}
                className={`px-8 py-3 text-sm font-medium uppercase tracking-widest transition-all ${
                  active === i
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                  <h4 className="font-serif text-xl text-foreground mb-1">{loc.name}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {loc.floor}<br />
                    {loc.address}<br />
                    {loc.area}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                  <h4 className="font-serif text-xl text-foreground mb-2">Contact</h4>
                  <p className="text-muted-foreground mb-1">Reservations & Inquiries</p>
                  <a
                    href="tel:01898876666"
                    data-testid="link-phone-contact"
                    className="text-primary hover:underline text-lg"
                  >
                    01898876666
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                  <h4 className="font-serif text-xl text-foreground mb-2">Hours</h4>
                  {/* PLACEHOLDER - confirm before going live */}
                  <p className="text-muted-foreground">
                    Everyday<br />
                    12:00 PM – 11:00 PM
                  </p>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(loc.address + ', ' + loc.area)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-primary hover:text-primary/80 transition-colors uppercase tracking-widest font-medium"
                data-testid="link-directions"
              >
                Get Directions
                <span className="ml-2">→</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            key={`map-${active}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="relative h-[400px] md:h-[500px] w-full"
          >
            <div className="absolute -inset-4 border border-primary/20" />
            <iframe
              src={loc.mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-10 grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity"
              title={`Map – AVANO ${loc.label}`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
