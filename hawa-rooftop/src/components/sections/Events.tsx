import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import hawaEvent from '@/assets/real/event-setup.jpg';

export function Events() {
  return (
    <section id="events" className="py-16 md:py-32 relative overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0 parallax-bg opacity-30 mix-blend-luminosity"
        style={{ backgroundImage: `url(${hawaEvent})` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background z-10"></div>

      <div className="container relative z-20 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <FadeIn>
              <span className="uppercase tracking-[0.2em] text-primary text-sm block mb-4">Celebrate With Us</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">Curated For <br/><span className="italic text-muted-foreground">Your Special Days</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 font-light">
                Whether it's an intimate anniversary dinner, a lavish birthday celebration, or a corporate gathering, Hawa Rooftop provides an unparalleled setting. Our dedicated events team ensures every detail is flawless—from custom floral arrangements to bespoke menus under the stars.
              </p>
              <ul className="space-y-4 mb-10">
                {['Birthdays & Anniversaries', 'Corporate Dinners', 'Private Rooftop Buyouts', 'Custom Table Setups'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-foreground/80 font-light">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="w-full sm:w-auto">Inquire About Events</Button>
            </FadeIn>
          </div>

          <div className="relative">
            <FadeIn direction="left" delay={0.2}>
              <div className="relative aspect-square overflow-hidden rounded-full border border-white/10 p-4">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img 
                    src={hawaEvent} 
                    alt="Rooftop event setup with floral arch and skyline view" 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative rotating text or circle could go here, keeping it elegant with a border for now */}
                <div className="absolute inset-0 rounded-full border border-primary/20 scale-95"></div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
