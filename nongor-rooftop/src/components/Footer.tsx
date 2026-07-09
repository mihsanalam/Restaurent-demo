import { Facebook, Instagram, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-border/50 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <img src="/logo.jpg" alt="Nongor Rooftop Logo" className="h-12 w-12 rounded-full object-cover mb-6 border border-border opacity-90" />
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-light">
              An urban garden escape anchored in the sky. Drop anchor, stay awhile, and experience the botanical magic above Mirpur.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/nongorresturantbd/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all"
              >
                <Facebook className="h-4 w-4" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all">
                <Instagram className="h-4 w-4" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Explore</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#experience" className="hover:text-secondary transition-colors">The Experience</a></li>
              <li><a href="#menu" className="hover:text-secondary transition-colors">Menu Preview</a></li>
              <li><a href="#gallery" className="hover:text-secondary transition-colors">Gallery</a></li>
              <li><a href="#reserve" className="hover:text-secondary transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="tel:+8801896288665" className="hover:text-secondary transition-colors">01896288665</a></li>
              <li><a href="https://wa.me/8801896288665" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">WhatsApp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Visit</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="leading-relaxed">
                12, Nur Islam Mollah Ave,<br />
                Holding No. 5, Shujaat Nagar,<br />
                Mirpur 12, Dhaka 1216
              </li>
              <li>Everyday: 4:00 PM – 12:00 AM</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} Nongor Rooftop. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-medium text-foreground hover:text-secondary transition-colors"
          >
            Back to Top <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
