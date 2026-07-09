import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const menuData = {
  beverages: [
    { name: "Signature Iced Latte", description: "Our house espresso blend over ice with a touch of vanilla.", price: "৳350" },
    { name: "Classic Cappuccino", description: "Rich espresso beneath a thick, creamy layer of frothed milk.", price: "৳320" },
    { name: "Matcha Green Tea", description: "Ceremonial grade matcha whisked with steamed almond milk.", price: "৳380" },
    { name: "Cold Brew Americano", description: "Steeped for 18 hours for a smooth, bold finish.", price: "৳280" },
  ],
  mocktails: [
    { name: "Sunset Oasis", description: "Mango, passionfruit, and a splash of citrus with sparkling soda.", price: "৳400" },
    { name: "Mint & Lime Cooler", description: "Fresh muddled mint, fresh lime juice, and sweet syrup.", price: "৳350" },
    { name: "Berry Breeze", description: "Mixed wild berries blended with crushed ice and mint.", price: "৳380" },
    { name: "Ocean Blue Fizz", description: "Blue curacao, lemon, and Sprite for a refreshing sip.", price: "৳350" },
  ],
  bites: [
    { name: "Crispy Calamari", description: "Lightly dusted calamari rings served with house tartare sauce.", price: "৳550" },
    { name: "Loaded Nachos", description: "Crispy tortillas topped with melted cheese, jalapeños, and salsa.", price: "৳450" },
    { name: "Spicy Garlic Mushrooms", description: "Sautéed button mushrooms in a rich garlic butter sauce.", price: "৳380" },
    { name: "Chicken Satay", description: "Grilled marinated chicken skewers with peanut dipping sauce.", price: "৳480" },
  ],
  mains: [
    { name: "Grilled Peri Peri Chicken", description: "Half chicken marinated in our secret spicy peri peri blend, served with wedges.", price: "৳850" },
    { name: "Classic Beef Burger", description: "Premium beef patty, caramelized onions, cheddar, and our signature sauce.", price: "৳650" },
    { name: "Creamy Mushroom Pasta", description: "Penne tossed in a rich, garlicky mushroom cream sauce topped with parmesan.", price: "৳600" },
    { name: "Seafood Platter", description: "A generous selection of grilled prawns, calamari, and fish fillet.", price: "৳1200" },
  ],
  desserts: [
    { name: "Molten Lava Cake", description: "Warm chocolate cake with a gooey center, served with vanilla ice cream.", price: "৳450" },
    { name: "Classic Cheesecake", description: "Rich, dense New York style cheesecake with berry compote.", price: "৳400" },
    { name: "Tiramisu", description: "Espresso-soaked ladyfingers layered with mascarpone cream.", price: "৳480" },
  ]
};

export default function MenuPreview() {
  const whatsappLink = "https://wa.me/8801896288665?text=Hi%20Nongor%2C%20I%27d%20like%20to%20reserve%20a%20table";

  return (
    <section className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            A Taste of the Evening
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curated selection of our offerings. {/* PLACEHOLDER - replace with real menu data */}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="beverages" className="w-full">
            <div className="flex justify-center mb-10 w-full px-4">
              <TabsList className="flex flex-wrap justify-center items-center h-auto gap-1.5 bg-background/50 border border-border p-1.5 w-full max-w-md md:max-w-max rounded-xl">
                <TabsTrigger value="beverages" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-1.5 px-3.5 text-xs sm:text-sm">Coffee & Beverages</TabsTrigger>
                <div className="h-4 w-px bg-border/60 self-center" />
                <TabsTrigger value="mocktails" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-1.5 px-3.5 text-xs sm:text-sm">Mocktails & Shakes</TabsTrigger>
                <div className="h-4 w-px bg-border/60 self-center" />
                <TabsTrigger value="bites" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-1.5 px-3.5 text-xs sm:text-sm">Light Bites</TabsTrigger>
                <div className="h-4 w-px bg-border/60 self-center" />
                <TabsTrigger value="mains" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-1.5 px-3.5 text-xs sm:text-sm">Mains</TabsTrigger>
                <div className="h-4 w-px bg-border/60 self-center" />
                <TabsTrigger value="desserts" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-1.5 px-3.5 text-xs sm:text-sm">Desserts</TabsTrigger>
              </TabsList>
            </div>

            {Object.entries(menuData).map(([category, items]) => (
              <TabsContent key={category} value={category} className="mt-0 outline-none">
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {items.map((item, index) => (
                    <div key={index} className="group relative">
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="font-serif text-xl font-medium text-foreground relative inline-block">
                          {item.name}
                          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all group-hover:w-full"></span>
                        </h4>
                        <div className="flex items-center gap-4 flex-1 mx-4">
                          <div className="h-[1px] bg-border/50 flex-1 border-dashed border-b border-border/50 bg-transparent"></div>
                          <span className="text-secondary font-medium tracking-wider">{item.price}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed pr-16">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-16 text-center">
            <p className="text-sm text-muted-foreground mb-6 italic font-serif">
              Full menu available at the restaurant. Menu items and prices are subject to change.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Reserve via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
