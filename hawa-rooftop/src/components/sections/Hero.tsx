import { FadeIn } from '@/components/FadeIn';
import hawaLogo from '@/assets/hawa-logo.png';
import hawaHero from '@/assets/hawa-rooftop-hero.webp';

export function Hero() {
  return (
    <section 
      id="hero" 
      className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden parallax-bg"
      style={{ backgroundImage: `url(${hawaHero})` }}
    >
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />

      <div className="container relative z-20 mx-auto px-6 flex flex-col items-center text-center">
        <FadeIn delay={0.1} duration={0.6}>
          <img 
            src={hawaLogo} 
            alt="Hawa Rooftop Restaurant Logo" 
            className="h-16 md:h-24 object-contain mb-6 drop-shadow-2xl" 
          />
        </FadeIn>
        
        <FadeIn delay={0.2} duration={0.6}>
          <p className="font-sans uppercase tracking-[0.3em] text-primary mb-4 text-sm md:text-base text-glow">
            Dhaka's Premier Rooftop Oasis
          </p>
        </FadeIn>

        <FadeIn delay={0.3} duration={0.6}>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white max-w-4xl leading-tight mb-6 drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">
            The Calm Above <br />
            <span className="italic text-foreground/90">The Chaos</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.4} duration={0.6}>
          <a
            href="#reservations"
            className="inline-flex h-14 items-center justify-center rounded-md bg-primary px-10 text-sm font-medium uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#reservations')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Reserve Your Experience
          </a>
        </FadeIn>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a href="#experience" aria-label="Scroll to Experience section" className="text-white/50 hover:text-primary transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
