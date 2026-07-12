import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu as MenuIcon, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <motion.img 
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            src="/images/logo.png" 
            alt="Little Italy Logo" 
            className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-sm"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-foreground/80 hover:text-primary font-semibold transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="tel:01775131542" 
              className="flex items-center gap-2 text-foreground font-bold hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              01775131542
            </a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/8801775131542?text=Hi%20Little%20Italy%2C%20I%27d%20like%20to%20place%20an%20order"
              target="_blank"
              rel="norenoopener noreferrer"
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-bold shadow-md shadow-primary/20 hover:bg-primary/90 hover:shadow-primary/30 transition-all"
            >
              Order on WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(true)}
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-background z-50 flex flex-col pt-20 px-6 pb-6 h-[100dvh] overflow-y-auto"
          >
            <button 
              className="absolute top-6 right-6 p-2 text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="flex flex-col gap-6 text-center text-2xl font-display font-bold mt-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="mt-auto pt-10 flex flex-col gap-4">
              <a 
                href="tel:01775131542" 
                className="flex items-center justify-center gap-2 text-foreground font-bold text-xl"
              >
                <Phone className="w-5 h-5 text-primary" />
                01775131542
              </a>
              <a
                href="https://wa.me/8801775131542?text=Hi%20Little%20Italy%2C%20I%27d%20like%20to%20place%20an%20order"
                target="_blank"
                rel="norenoopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-primary text-primary-foreground text-center py-4 rounded-full font-bold text-lg shadow-lg"
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
