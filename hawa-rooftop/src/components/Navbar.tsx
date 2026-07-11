import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import hawaLogo from '@/assets/hawa-logo.png';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Events', href: '#events' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled || isOpen
            ? 'bg-background/90 backdrop-blur-md border-b border-white/5 py-4'
            : 'bg-transparent py-6'
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a 
            href="#" 
            onClick={(e) => {
              scrollToSection(e, '#hero');
              setIsOpen(false);
            }}
            className="flex items-center gap-3"
          >
            <img 
              src={hawaLogo} 
              alt="Hawa Rooftop Restaurant" 
              className="h-10 object-contain"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm uppercase tracking-widest text-foreground/80 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <a
            href="#reservations"
            onClick={(e) => scrollToSection(e, '#reservations')}
            className="hidden md:inline-flex h-10 items-center justify-center rounded-md border border-primary px-6 text-xs uppercase tracking-widest text-primary hover:bg-primary/10 transition-colors"
          >
            Book a Table
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors focus:outline-none z-50 p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-background/98 backdrop-blur-lg md:hidden transition-all duration-500 flex flex-col justify-center items-center gap-8 px-6',
          isOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        )}
      >
        <nav className="flex flex-col items-center gap-8 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                scrollToSection(e, link.href);
                setIsOpen(false);
              }}
              className="text-lg uppercase tracking-[0.2em] text-foreground/85 hover:text-primary transition-colors py-2"
            >
              {link.name}
            </a>
          ))}
          
          <a
            href="#reservations"
            onClick={(e) => {
              scrollToSection(e, '#reservations');
              setIsOpen(false);
            }}
            className="inline-flex h-12 items-center justify-center rounded-md border border-primary px-8 text-xs uppercase tracking-widest text-primary hover:bg-primary/10 transition-colors mt-4"
          >
            Book a Table
          </a>
        </nav>
      </div>
    </>
  );
}
