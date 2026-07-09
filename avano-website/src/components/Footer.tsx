import React, { memo } from 'react';
import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';

const Footer = memo(function Footer() {
  return (
    <footer className="bg-black py-16 border-t border-white/5 relative overflow-hidden">
      {/* Subtle background motif */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1 flex flex-col items-start">
            <img src="/avano-logo.png" alt="AVANO Logo" className="h-16 w-auto mb-6" loading="lazy" decoding="async" />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Where culinary borders dissolve. The premier rooftop Asian fusion destination in Dhanmondi.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-primary mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#reservation" className="hover:text-primary transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-primary mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-3 mt-1 shrink-0 text-primary" />
                <span>
                  <strong className="text-foreground/70">Dhanmondi:</strong><br />
                  House #54, Rd #10/A, Shat Masjid Road, Dhaka 1209<br />
                  <strong className="text-foreground/70">Mirpur:</strong><br />
                  House #45, Safura Tower, Rd No. 7, Mirpur 12, Dhaka 1216
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-3 shrink-0 text-primary" />
                <a href="tel:01898876666" className="hover:text-primary transition-colors">01898876666</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-primary mb-6">Hours</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Everyday</span>
                <span>12:00 PM – 11:00 PM</span>
              </li>
            </ul>
            <div className="mt-6 flex space-x-4">
              <a 
                href="https://www.facebook.com/avanorestaurant/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black hover:border-primary transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground/60">
          <p>&copy; {new Date().getFullYear()} AVANO. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Website by Fine Dining Digital</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
