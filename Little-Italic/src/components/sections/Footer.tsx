import { MapPin, Phone, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white rounded-2xl p-2 flex items-center justify-center">
                <img src="/images/logo.png" alt="Little Italy Logo" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-3xl font-black font-display tracking-tight">Little Italy</h3>
            </div>
            <p className="text-zinc-400 font-medium max-w-sm leading-relaxed text-lg">
              Serving up fresh, handcrafted pizza, pasta, and comfort food right in the heart of Dhaka. Bold flavors, big portions, and neighborhood energy.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold font-display mb-6 tracking-tight">Quick Links</h4>
            <ul className="space-y-4 font-medium text-zinc-400">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold font-display mb-6 tracking-tight">Contact</h4>
            <ul className="space-y-5 font-medium text-zinc-400">
              <li className="flex gap-4">
                <MapPin className="w-6 h-6 text-primary shrink-0" />
                <span className="leading-relaxed">25, Nasim Tower, 29 Zoo Road, Dhaka 1216</span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="w-6 h-6 text-primary shrink-0" />
                <a href="tel:01775131542" className="hover:text-primary transition-colors text-lg">01775131542</a>
              </li>
            </ul>
            <div className="flex gap-4 mt-8">
              <a href="#" className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-primary transition-all">
                <Facebook className="w-5 h-5 fill-current" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-500 font-medium text-sm">
          <p>&copy; {new Date().getFullYear()} Little Italy Bangladesh. All rights reserved.</p>
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800">
              <span className="text-amber-500 font-bold">5.0★</span> 
              <span>(680 Google Reviews)</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
