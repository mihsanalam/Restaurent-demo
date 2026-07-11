import { FadeIn } from '@/components/FadeIn';
import hawaLogo from '@/assets/hawa-logo.png';

export function Footer() {
  return (
    <footer className="bg-[#0A0908] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          <div className="md:col-span-5">
            <FadeIn>
              <img 
                src={hawaLogo} 
                alt="Hawa Rooftop Restaurant" 
                className="h-16 object-contain mb-6 opacity-80" 
              />
              <p className="text-muted-foreground font-light max-w-sm mb-8 leading-relaxed">
                A lush rooftop oasis above the busy city of Dhaka. Experience premium dining, open-air ambiance, and stunning skyline views.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 1.926-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 1.927 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-1.924 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-1.926-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="md:col-span-3">
            <FadeIn delay={0.2}>
              <h4 className="text-sm font-medium uppercase tracking-widest text-white mb-6">Contact</h4>
              <ul className="space-y-4 text-muted-foreground font-light text-sm">
                <li><a href="tel:+8801407090455" className="hover:text-primary transition-colors">+880 1407-090455</a></li>
                <li><a href="mailto:info@hawarooftop.com" className="hover:text-primary transition-colors">info@hawarooftop.com</a></li>
              </ul>
            </FadeIn>
          </div>

          <div className="md:col-span-4">
            <FadeIn delay={0.4}>
              <h4 className="text-sm font-medium uppercase tracking-widest text-white mb-6">Location</h4>
              <address className="not-italic text-muted-foreground font-light text-sm leading-relaxed">
                Tania Fashion Ltd.<br />
                Sujat Mansion, Begum Rokeya Avenue<br />
                Mirpur, Dhaka 1216<br />
                Bangladesh
              </address>
              
              <div className="mt-6 flex items-center gap-2">
                <span className="text-primary font-medium text-lg">4.0</span>
                <div className="flex text-primary">
                  {[1, 2, 3, 4].map(i => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  ))}
                  <svg className="w-4 h-4 fill-current text-primary/30" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                </div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground ml-1">(1062 Reviews)</span>
              </div>
            </FadeIn>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60 uppercase tracking-widest">
            © {new Date().getFullYear()} Hawa Rooftop Restaurant. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground/60 hover:text-white uppercase tracking-widest transition-colors">Privacy</a>
            <a href="#" className="text-xs text-muted-foreground/60 hover:text-white uppercase tracking-widest transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
