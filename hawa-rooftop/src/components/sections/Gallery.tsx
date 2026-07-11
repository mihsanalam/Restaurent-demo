import { FadeIn } from '@/components/FadeIn';
import hawaHero from '@/assets/hawa-rooftop-hero.webp';
import interiorDining from '@/assets/real/interior-dining.jpg';
import exteriorFacade from '@/assets/real/exterior-facade.jpg';
import entranceSignage from '@/assets/real/entrance-signage.jpg';
import eventSetup from '@/assets/real/event-setup.jpg';
import dishSpread from '@/assets/real/dish-spread.jpg';
import dishWontons from '@/assets/real/dish-crispy-wontons.jpg';
import dishStuffedCrust from '@/assets/real/dish-stuffed-crust-pizza.jpg';
import loungeSeating from '@/assets/real/lounge-seating.jpg';
import chandelierInterior from '@/assets/real/chandelier-interior.jpg';
import terraceLounge from '@/assets/real/terrace-lounge.jpg';
import gardenCorner from '@/assets/real/garden-corner.jpg';
import buildingExterior from '@/assets/real/building-exterior.jpg';
import decorCorner from '@/assets/real/decor-corner.jpg';
import pergolaDining from '@/assets/real/pergola-dining.jpg';

export function Gallery() {
  // Note: ambiance/interior/exterior shots are sourced from small thumbnails,
  // so they are kept to single grid cells (~their native size) to avoid
  // upscaling blur. Only the hero photo and the higher-resolution dish
  // photos are large enough to safely span multiple cells.
  const images = [
    { src: hawaHero, alt: 'The rooftop terrace', className: 'col-span-2 row-span-2 md:col-span-2 md:row-span-2' },
    { src: interiorDining, alt: 'Interior dining area with arched windows', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: exteriorFacade, alt: 'Bamboo facade entrance', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: entranceSignage, alt: 'Welcome entrance with floral display', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: eventSetup, alt: 'Rooftop event setup with floral arch', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: dishSpread, alt: 'A spread of signature dishes', className: 'col-span-2 row-span-1 md:col-span-2 md:row-span-1' },
    { src: chandelierInterior, alt: 'Statement chandelier over the dining hall', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: loungeSeating, alt: 'Cozy rooftop lounge seating among greenery', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: terraceLounge, alt: 'Terrace lounge with red cushioned chairs', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: dishWontons, alt: 'Crispy fried wontons with dip', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: gardenCorner, alt: 'Lush garden corner with round window', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: dishStuffedCrust, alt: 'Hot dog stuffed crust pizza', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: decorCorner, alt: 'Ornate mirror and decor corner', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: buildingExterior, alt: 'Building exterior framed by bougainvillea', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
    { src: pergolaDining, alt: 'Dining tables under a glass pergola', className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1' },
  ];

  return (
    <section id="gallery" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-primary text-sm block mb-4">The Atmosphere</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl">Captured Moments</h2>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-6 md:mt-0">
            <p className="text-muted-foreground font-light max-w-md">
              A glimpse into the ambiance that awaits. From sunset golden hours to sparkling nights under the open sky.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[250px]">
          {images.map((img, idx) => (
            <FadeIn 
              key={idx} 
              delay={Math.min((idx % 4) * 0.05, 0.2)} 
              className={`relative overflow-hidden group rounded-sm ${img.className}`}
            >
              <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={img.src} 
                alt={img.alt} 
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
