import { FadeIn } from '@/components/FadeIn';
import hawaHero from '@/assets/hawa-rooftop-hero.webp';
import hawaGallery2 from '@/assets/real/exterior-facade.jpg';

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-32 bg-background relative z-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
            <FadeIn direction="left">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <img 
                  src={hawaHero} 
                  alt="Rooftop terrace strung with bamboo lanterns at dusk" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>
            </FadeIn>
            
            <FadeIn delay={0.3} direction="up" className="absolute -bottom-10 -right-10 w-1/2 max-w-[220px] hidden md:block">
              <div className="relative aspect-square overflow-hidden rounded-sm border-8 border-background">
                <img 
                  src={hawaGallery2} 
                  alt="Hawa Rooftop bamboo facade and signage" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
          </div>

          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <FadeIn>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-primary"></div>
                <span className="uppercase tracking-[0.2em] text-primary text-sm">Our Philosophy</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
                Nature Meets <br />
                <span className="italic text-muted-foreground">The Sky</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6 font-light">
                Discover a sanctuary suspended above the bustling streets of Mirpur. At Hawa Rooftop Restaurant, we've curated a space where the city's energy fades into a gentle hum, replaced by the soft glow of warm string lights and the rustle of our garden terrace.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10 font-light">
                Dine under an elegant canopy of handwoven bamboo lanterns. Step onto our astroturf lawn, wander the brick pathways, and let the sweeping views of the Dhaka skyline serve as the perfect backdrop for your evening.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                <div>
                  <h4 className="text-3xl font-serif text-foreground mb-2">Open Air</h4>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest">Breeze & Stars</p>
                </div>
                <div>
                  <h4 className="text-3xl font-serif text-foreground mb-2">Aesthetic</h4>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest">Bamboo & Greens</p>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
