import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Party Bookings", href: "#party-bookings" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center group">
          <img
            src="/logo-transparent.png"
            alt="Celebrate Cafe & Restaurant"
            className="h-10 w-auto max-w-[110px] object-contain transition-transform group-hover:scale-105 md:h-12 md:max-w-[160px]"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-6 mr-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-primary ${
                  isScrolled ? "text-foreground" : "text-white/90"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <a href="tel:01825655656" className={`flex items-center gap-2 font-medium transition-colors hover:text-primary ${isScrolled ? "text-foreground" : "text-white/90"}`}>
            <Phone size={18} />
            01825655656
          </a>
          
          <Button asChild className="bg-[#25D366] hover:bg-[#128C7E] text-white border-none">
            <a href="https://wa.me/8801825655656?text=Hi%20Celebrate%20Cafe%2C%20I'd%20like%20to%20book%20a%20table" target="_blank" rel="noreferrer">
              Message on WhatsApp
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 ${isScrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-foreground font-medium py-2 border-b border-border/50"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-3">
            <a href="tel:01825655656" className="flex items-center gap-2 text-foreground font-medium py-2">
              <Phone size={18} className="text-primary" />
              01825655656
            </a>
            <Button asChild className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white">
              <a href="https://wa.me/8801825655656?text=Hi%20Celebrate%20Cafe%2C%20I'd%20like%20to%20book%20a%20table" target="_blank" rel="noreferrer">
                Message on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
