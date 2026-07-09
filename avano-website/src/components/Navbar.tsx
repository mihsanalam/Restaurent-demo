import React, { useState, useEffect, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Defined outside component — never re-allocated on render
const navLinks = [
  { name: 'Home',        href: '#home' },
  { name: 'Menu',        href: '#menu' },
  { name: 'Gallery',     href: '#gallery' },
  { name: 'About',       href: '#about' },
  { name: 'Reservation', href: '#reservation' },
  { name: 'Contact',     href: '#contact' },
];

const Navbar = memo(function Navbar() {
  const [isScrolled, setIsScrolled]           = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Throttled scroll handler using requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);
  const toggleMobileMenu = useCallback(
    () => setIsMobileMenuOpen(prev => !prev),
    []
  );

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#home" className="block relative z-50">
          <img src="/avano-logo.png" alt="AVANO Logo" className="h-10 w-auto" loading="eager" decoding="sync" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex items-center space-x-4 border-l border-white/10 pl-6">
            <a href="tel:01898876666" className="flex items-center text-sm font-medium hover:text-primary transition-colors group">
              <Phone className="w-4 h-4 mr-2 text-primary group-hover:scale-110 transition-transform" />
              01898876666
            </a>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-6">
              <a href="https://wa.me/8801898876666?text=Hi%20AVANO%2C%20I%27d%20like%20to%20place%20an%20order" target="_blank" rel="noopener noreferrer">
                Order on WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden relative z-50 text-foreground"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center space-y-8 h-screen"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={closeMobileMenu}
                  className="text-2xl font-serif hover:text-primary transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col items-center space-y-4 mt-8"
              >
                <a href="tel:01898876666" className="flex items-center text-lg font-medium text-primary">
                  <Phone className="w-5 h-5 mr-2" />
                  01898876666
                </a>
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 py-6 text-lg">
                  <a href="https://wa.me/8801898876666?text=Hi%20AVANO%2C%20I%27d%20like%20to%20place%20an%20order" target="_blank" rel="noopener noreferrer">
                    Order on WhatsApp
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
});

export default Navbar;
