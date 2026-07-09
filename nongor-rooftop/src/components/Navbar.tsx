import { useState, useEffect } from "react";
import { Menu, X, Phone, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Experience", href: "#experience" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reserve", href: "#reserve" },
    { name: "Visit Us", href: "#visit" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappLink = "https://wa.me/8801896288665?text=Hi%20Nongor%2C%20I%27d%20like%20to%20reserve%20a%20table";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border/50 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          className="flex items-center gap-2"
          data-testid="link-home-logo"
        >
          <img
            src="/logo.jpg"
            alt="Nongor Rooftop Logo"
            className="h-10 w-10 rounded-full object-cover border border-white/30 transition-all duration-300"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`text-sm font-medium transition-colors hover:text-secondary ${
                    scrolled ? "text-foreground/80" : "text-white/90"
                  }`}
                  data-testid={`link-nav-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="tel:+8801896288665"
              className={`transition-colors flex items-center gap-2 text-sm hover:text-secondary ${
                scrolled ? "text-foreground/80" : "text-white/90"
              }`}
              data-testid="link-call-nav"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden lg:inline">01896288665</span>
            </a>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              data-testid="button-theme-toggle"
              className={`p-2 rounded-full transition-all hover:bg-white/10 ${
                scrolled ? "text-foreground/70 hover:bg-foreground/10" : "text-white/80"
              }`}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_15px_rgba(29,143,135,0.4)] transition-all">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" data-testid="button-reserve-nav">
                Reserve a Table
              </a>
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden p-2 transition-colors z-50 ${
            mobileMenuOpen ? "text-foreground" : scrolled ? "text-foreground" : "text-white"
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-background/98 backdrop-blur-md transition-all duration-300 ${
          mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-6 pt-24 pb-8 flex flex-col justify-between h-full overflow-y-auto">
          <div className="flex flex-col gap-6">
            <ul className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-2xl font-serif font-medium text-foreground hover:text-secondary transition-colors block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5 mt-auto">
            <div className="h-px w-full bg-border/50" />
            <div className="flex items-center justify-between">
              <a
                href="tel:+8801896288665"
                className="text-foreground hover:text-secondary transition-colors flex items-center gap-2 font-medium"
              >
                <Phone className="h-5 w-5" />
                <span>01896288665</span>
              </a>
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-colors px-3 py-1.5 rounded-full border border-border"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
              </button>
            </div>
            <Button asChild className="w-full bg-primary text-primary-foreground py-6 text-base rounded-full">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Reserve a Table
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
