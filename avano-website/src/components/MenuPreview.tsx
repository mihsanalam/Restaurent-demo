import React from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

type MenuItem = { name: string; desc?: string; price: string; spicy?: string };

const menuData: Record<string, MenuItem[]> = {
  Ramen: [
    { name: "Japanese Toriniku Chicken Ramen", desc: "Rich chicken broth, pulled chicken, soft egg, nori", price: "449" },
    { name: "Creamy Miso Chicken Ramen", desc: "White miso base, tender chicken, bamboo shoots, scallion", price: "499" },
    { name: "Tokyo Beef Ramen", desc: "Soy-based tonkotsu blend, braised beef, mushrooms, egg", price: "489" },
    { name: "Korean Spicy Chicken Ramen", desc: "Gochujang broth, chicken, kimchi, soft-boiled egg", price: "489", spicy: "hot" },
    { name: "Korean Spicy Seafood Ramen", desc: "Fiery seafood broth, prawn, squid, clams, glass noodles", price: "559", spicy: "hot" },
    { name: "Chef's Special Korean Spicy Beef Ramen", desc: "House signature — slow-braised beef, chili oil, brisket, ramen egg", price: "559", spicy: "hot" },
  ],
  "Rice Bowl": [
    { name: "Naga Chicken Rice Bowl", desc: "Naga chilli marinated chicken over steamed jasmine rice", price: "429", spicy: "extra" },
    { name: "Korean Yummy Chicken Rice Bowl", desc: "Sweet-spicy Korean sauce, grilled chicken, sesame, pickled daikon", price: "469", spicy: "mild" },
    { name: "Korean Chicken Bulgogi Rice Bowl", desc: "Classic bulgogi marinade, tender chicken thigh, steamed rice", price: "529" },
    { name: "Cilantro Cheesy Chicken Rice Bowl", desc: "Grilled chicken, fresh cilantro, melted cheese, garlic rice", price: "549" },
    { name: "Special Spicy Beef Rice Bowl", desc: "Wok-seared spiced beef, crispy shallots, fried egg, rice", price: "599", spicy: "mild" },
    { name: "Mixed Seafood Rice Bowl", desc: "Prawn, squid & fish in a savory sauce over steamed rice", price: "569", spicy: "mild" },
    { name: "Korean Peri Peri Chicken Rice Bowl", desc: "Peri peri glazed chicken, charred corn, pickled slaw, rice", price: "589", spicy: "hot" },
    { name: "Szechuan Chicken Rice Bowl", desc: "Numbing Szechuan peppercorn chicken, chili oil, crispy garlic", price: "549", spicy: "mild" },
    { name: "Haixian Rice Bowl", desc: "Mixed seafood in XO hoisin sauce, steamed jasmine rice", price: "569" },
  ],
  "Seafood": [
    { name: "Stir Fried Calamari", desc: "Wok-tossed squid rings, chili, garlic, spring onion", price: "479", spicy: "mild" },
    { name: "Fisherman's Boat", desc: "Whole catch of the day, steamed or fried, Asian aromatics", price: "599", spicy: "mild" },
    { name: "Spicy Prawn Sizzling", desc: "Jumbo prawns on a sizzling iron plate, chili butter sauce", price: "599", spicy: "mild" },
    { name: "Blazing Naga Prawn", desc: "Naga chilli marinated whole prawns, grilled over flame", price: "599", spicy: "hot" },
    { name: "AVANO Special Seafood BBQ", desc: "House blend BBQ sauce, mixed seafood platter, grilled", price: "599", spicy: "mild" },
    { name: "AVANO Special Chilli Crab", desc: "Whole mud crab, tangy spiced tomato-chilli gravy", price: "499", spicy: "mild" },
    { name: "Creamy Lemon Butter Salmon", desc: "Pan-roasted whole salmon, lemon butter cream, dill oil", price: "1850" },
    { name: "Deep Fried Snapper with Sweet & Sour", desc: "Whole red snapper, house sweet & sour sauce, fried garlic", price: "1850" },
  ],
  "Rice & Vegetables": [
    { name: "Steamed Rice", price: "115" },
    { name: "Fried Rice Chicken", desc: "Wok-fried jasmine rice, tender chicken, egg, vegetables", price: "269" },
    { name: "Fried Rice Beef", desc: "Wok-fried jasmine rice, sliced beef, aromatics", price: "309" },
    { name: "Fried Rice Egg", desc: "Classic egg fried rice, spring onion, soy", price: "199" },
    { name: "AVANO Tom Yum Fried Rice Chicken", desc: "Tom yum spiced fried rice, chicken, lemongrass, kaffir lime", price: "329" },
    { name: "AVANO Tom Yum Fried Rice Mixed", desc: "Tom yum fried rice with mixed chicken and seafood", price: "419" },
    { name: "Classical Thai Mixed Fried Rice", desc: "Authentic Thai seasoning, mixed protein, basil, chili", price: "469" },
    { name: "AVANO House Special Asian Fried Rice", desc: "Spicy Naga / Medium Spicy / Less Spicy — choose your heat", price: "489", spicy: "mild" },
    { name: "Mixed Vegetables (Gravy)", desc: "Seasonal Asian vegetables, light savory gravy", price: "299" },
    { name: "AVANO Special Szechuan Vegetables", desc: "Wok-tossed vegetables, Szechuan peppercorn, dried chili", price: "399" },
    { name: "Soy Glazed Tofu in Nanban Sauce", desc: "Silken tofu, Japanese nanban sweet vinegar sauce, scallion", price: "389" },
  ],
  Desserts: [
    { name: "Red Rubies with Coco Milk", desc: "Thai classic — water chestnuts in jasmine coconut milk, crushed ice", price: "249" },
    { name: "Chocolate Brownie With Ice-cream", desc: "Warm fudge brownie, vanilla ice cream, chocolate drizzle", price: "349" },
    { name: "Mango Sticky Rice with Ice Cream", desc: "Sweet glutinous rice, fresh mango, coconut cream, ice cream", price: "549" },
    { name: "Sesame Chips with Honey and Ice-cream", desc: "Crispy sesame wafers, floral honey, premium vanilla ice cream", price: "249" },
  ],
  Drinks: [
    { name: "— Refreshing Drinks —", price: "" },
    { name: "Refreshing Lemon Mint", price: "248" },
    { name: "Virgin Mojito", price: "248" },
    { name: "Strawberry Mojito", price: "269" },
    { name: "Kiwi Mojito", price: "269" },
    { name: "Red Sea", price: "248" },
    { name: "Blue Ocean", price: "248" },
    { name: "Pink Guava Blossom Mojito", price: "248" },
    { name: "Sunset Mojito", price: "248" },
    { name: "Blackcurrant Sipper Mojito", price: "249" },
    { name: "— Fresh Juice —", price: "" },
    { name: "Orange Juice", price: "299" },
    { name: "Pineapple Juice", price: "269" },
    { name: "Watermelon Juice", price: "248" },
    { name: "Mango Juice", price: "299" },
    { name: "— Mocktails —", price: "" },
    { name: "Tropical Paradise", price: "349" },
    { name: "Pina Colada", price: "369" },
    { name: "Strawberry Orange Blast", price: "349" },
    { name: "Passion Sunburst", price: "349" },
    { name: "Peach Paradise", price: "349" },
    { name: "Kiwi Delight", price: "349" },
    { name: "Rainbow Heart", price: "329" },
    { name: "Sunrise", price: "329" },
    { name: "Purple Viking", price: "329" },
    { name: "Blue Hawaiian", price: "349" },
    { name: "— Cold Tea —", price: "" },
    { name: "Lemon Ice Tea", price: "169" },
    { name: "Peach Ice Tea", price: "229" },
    { name: "— Coffee —", price: "" },
    { name: "Espresso", price: "149" },
    { name: "Americano", desc: "Hot ৳199 / Cold ৳210", price: "199+" },
    { name: "Cappuccino", price: "229" },
    { name: "Latte", desc: "Hot ৳249 / Cold ৳310", price: "249+" },
    { name: "Spanish Latte", price: "320" },
    { name: "Flavoured Latte", desc: "Vanilla / Hazelnut / Caramel / Butterscotch — Hot ৳320 / Cold ৳369", price: "320+" },
    { name: "Mocha", desc: "Hot ৳329 / Cold ৳349", price: "329+" },
    { name: "Hot Chocolate", price: "349" },
    { name: "— Milkshake & Frappe —", price: "" },
    { name: "Oreo Milkshake", price: "349" },
    { name: "Blueberry Milkshake", price: "399" },
    { name: "Caramel Milkshake", price: "349" },
    { name: "Goa Lemon", price: "349" },
    { name: "Caramel Frappe", price: "379" },
    { name: "Dark Chocolate Frappe", price: "379" },
    { name: "Water", desc: "MRP", price: "" },
  ],
};

const spicyLabel: Record<string, string> = {
  mild: "Spicy",
  hot: "Extra Spicy",
  extra: "Very Spicy",
};

export default function MenuPreview() {
  const tabs = Object.keys(menuData);

  return (
    <section id="menu" className="py-24 bg-[#0a0a0a] relative border-t border-white/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Menu</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curated journey through the finest flavours of Asia. All prices in BDT. A 7% service charge will be added to your bill.
          </p>
        </motion.div>

        <Tabs defaultValue={tabs[0]} className="w-full max-w-4xl mx-auto">
          <TabsList className="w-full flex flex-wrap justify-center bg-transparent gap-2 h-auto mb-12">
            {tabs.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                data-testid={`tab-${category}`}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground bg-white/5 rounded-none px-5 py-2 text-sm"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((category) => (
            <TabsContent key={category} value={category} className="mt-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="divide-y divide-white/5"
              >
                {menuData[category].map((item, index) => {
                  const isSectionHeader = item.name.startsWith('—') && item.price === '';
                  if (isSectionHeader) {
                    return (
                      <div key={index} className="pt-8 pb-2 first:pt-0">
                        <span className="text-xs uppercase tracking-[0.2em] text-primary/70 font-medium">
                          {item.name.replace(/—/g, '').trim()}
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div
                      key={index}
                      data-testid={`menu-item-${index}`}
                      className="flex justify-between items-start py-5 group"
                    >
                      <div className="pr-6 flex-1 min-w-0">
                        <div className="flex items-center flex-wrap gap-2">
                          <h4 className="text-base font-serif text-foreground group-hover:text-primary transition-colors leading-snug">
                            {item.name}
                          </h4>
                          {item.spicy && (
                            <span className="text-[10px] uppercase tracking-wider text-orange-400 border border-orange-400/40 px-1.5 py-0.5 rounded-sm shrink-0">
                              {spicyLabel[item.spicy]}
                            </span>
                          )}
                        </div>
                        {item.desc && (
                          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                        )}
                      </div>
                      {item.price && (
                        <div className="text-primary font-serif whitespace-nowrap text-sm shrink-0 mt-0.5">
                          ৳{item.price}
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8"
            data-testid="button-order-whatsapp"
          >
            <a
              href="https://wa.me/8801898876666?text=Hi%20AVANO%2C%20I%27d%20like%20to%20see%20the%20full%20menu%20and%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Now via WhatsApp
            </a>
          </Button>
        </motion.div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
          <img src="/menu-food-1.png" alt="Signature dish" loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover opacity-80 hover:opacity-100 transition-opacity" />
          <img src="/menu-food-2.png" alt="Asian fusion dish" loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover opacity-80 hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </section>
  );
}
