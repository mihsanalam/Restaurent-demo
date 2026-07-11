import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import hawaFood1 from '@/assets/real/dish-seafood-salad.jpg';
import hawaFood2 from '@/assets/real/dish-biryani.jpg';
import hawaFood3 from '@/assets/real/dish-crispy-wontons.jpg';
import hawaFood4 from '@/assets/real/dish-stuffed-crust-pizza.jpg';

const menuItems = [
  {
    category: "Signatures",
    items: [
      { name: "Saffron Infused Biryani", price: "৳ 850", description: "Slow-cooked basmati, tender mutton, aromatic spices, sealed in a traditional handi." },
      { name: "Grilled Seabass", price: "৳ 1,200", description: "Pan-seared catch of the day, lemon butter herb sauce, charred asparagus." },
      { name: "Truffle Chicken Kebab", price: "৳ 750", description: "Charcoal grilled chicken infused with truffle oil and creamy marinade." }
    ]
  },
  {
    category: "Small Plates",
    items: [
      { name: "Crispy Calamari Rings", price: "৳ 550", description: "Lightly dusted squid, roasted garlic aioli, fresh lemon." },
      { name: "Mushroom Galouti", price: "৳ 480", description: "Melt-in-mouth mushroom patties, smoked spices, mini paratha." },
      { name: "Dynamite Prawns", price: "৳ 650", description: "Tempura prawns tossed in our signature spicy mayo glaze." }
    ]
  },
  {
    category: "Wok & Sizzlers",
    items: [
      { name: "Crispy Golden Wontons", price: "৳ 480", description: "Hand-folded dumplings, deep fried to a golden crisp, served with a tangy house dip." },
      { name: "Hawa Special Fried Rice", price: "৳ 520", description: "Wok-tossed rice with shrimp, egg ribbons, and charred spring onion." },
      { name: "Stuffed Crust Sizzling Pizza", price: "৳ 950", description: "Hand-stretched dough with a hot dog stuffed crust, melted mozzarella, and our signature sauce." }
    ]
  },
  {
    category: "Beverages & Mocktails",
    items: [
      { name: "Rooftop Sunset Cooler", price: "৳ 380", description: "Passionfruit, lime, and mint over crushed ice, finished with soda." },
      { name: "Bamboo Breeze Mojito", price: "৳ 420", description: "Fresh lime, mint leaves, and a splash of ginger ale." },
      { name: "Iced Cardamom Coffee", price: "৳ 350", description: "Cold brew infused with cardamom, served over ice with condensed milk." }
    ]
  }
];

export function Menu() {
  return (
    <section id="menu" className="py-16 md:py-32 bg-secondary/30 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-primary text-sm block mb-4">Culinary Excellence</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">A Taste of Elegance</h2>
            <p className="text-muted-foreground text-lg font-light">
              Crafted with passion, our menu is a celebration of rich flavors, premium ingredients, and exquisite presentation.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-full">
            <FadeIn direction="right" className="h-48 md:h-64">
              <img 
                src={hawaFood1} 
                alt="Thai-style seafood salad with crab, shrimp and lime" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-sm"
              />
            </FadeIn>
            <FadeIn delay={0.1} direction="up" className="h-48 md:h-64">
              <img 
                src={hawaFood2} 
                alt="Signature chicken biryani served in a copper handi" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-sm"
              />
            </FadeIn>
            <FadeIn delay={0.2} direction="up" className="h-48 md:h-64">
              <img 
                src={hawaFood3} 
                alt="Crispy golden wontons with dipping sauce" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-sm"
              />
            </FadeIn>
            <FadeIn delay={0.3} direction="up" className="h-48 md:h-64">
              <img 
                src={hawaFood4} 
                alt="Hot dog stuffed crust pizza" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-sm"
              />
            </FadeIn>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            {menuItems.map((section, idx) => (
              <div key={idx} className="mb-12 last:mb-0">
                <FadeIn delay={0.1 * idx}>
                  <h3 className="text-2xl font-serif text-white mb-8 pb-4 border-b border-white/10 uppercase tracking-wide">
                    {section.category}
                  </h3>
                  <div className="space-y-8">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="group">
                        <div className="flex justify-between items-baseline mb-2">
                          <h4 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">{item.name}</h4>
                          <div className="flex-1 mx-4 border-b border-dashed border-white/20 relative top-[-4px]"></div>
                          <span className="text-primary font-serif text-lg">{item.price}</span>
                        </div>
                        <p className="text-sm text-muted-foreground font-light">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </FadeIn>
              </div>
            ))}

            <FadeIn delay={0.4} className="mt-12 text-center lg:text-left">
              <Button variant="outline" className="text-sm">Download Full Menu</Button>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
