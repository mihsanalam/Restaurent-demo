
export function Footer() {
  return (
    <footer className="bg-foreground text-white py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          <div>
            <a href="#home" className="inline-block mb-4">
              <img
                src="/logo-transparent.png"
                alt="Celebrate Cafe & Restaurant"
                className="h-16 w-auto object-contain"
              />
            </a>
            <p className="text-white/60 mb-6 max-w-sm leading-relaxed">
              Your neighborhood spot for food & celebrations in Mirpur. Good food, good people, good times.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3 text-white/70">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#party-bookings" className="hover:text-primary transition-colors">Party Bookings</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Find Us</h4>
            <address className="not-italic text-white/70 space-y-2 mb-4 leading-relaxed">
              House 191, Road No. 10,<br/>
              Pallabi, Mirpur,<br/>
              Dhaka 1216
            </address>
            <a href="tel:01825655656" className="text-primary hover:underline font-medium">01825655656</a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-sm">
          <p>© 2025 Celebrate Cafe & Restaurant. All rights reserved.</p>
          {/* PLACEHOLDER - replace with real agency name */}
          <p>Website by <a href="#" className="hover:text-white transition-colors">Your Agency Name</a></p>
        </div>
      </div>
    </footer>
  );
}
