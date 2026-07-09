import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export function Menu() {
  // PLACEHOLDER - replace with real dishes and prices
  const menuCategories = [
    {
      id: "starters",
      label: "Starters & Snacks",
      items: [
        { name: "Crispy Chicken Wings", desc: "6pcs of juicy wings with house dip", price: "৳250" },
        { name: "Loaded Fries", desc: "Fries topped with cheese and jalapeños", price: "৳180" },
        { name: "Veg Spring Rolls", desc: "Crispy rolls stuffed with mixed veggies", price: "৳150" },
        { name: "Cheese Balls", desc: "Melted mozzarella in a crispy shell", price: "৳220" },
      ]
    },
    {
      id: "burgers",
      label: "Burgers & Fast Food",
      items: [
        { name: "Classic Beef Burger", desc: "Beef patty, lettuce, tomato, house sauce", price: "৳280" },
        { name: "Crispy Chicken Burger", desc: "Fried chicken breast, cheese, mayo", price: "৳260" },
        { name: "BBQ Smoky Burger", desc: "Beef patty with smoky BBQ sauce & onion rings", price: "৳320" },
        { name: "Club Sandwich", desc: "Triple decker with chicken, egg, and veggies", price: "৳240" },
      ]
    },
    {
      id: "pasta",
      label: "Pasta & Continental",
      items: [
        { name: "Spaghetti Arrabbiata", desc: "Spicy tomato sauce with parmesan", price: "৳350" },
        { name: "Creamy Mushroom Pasta", desc: "Penne in rich garlic mushroom sauce", price: "৳380" },
        { name: "Penne Bolognese", desc: "Rich minced beef and tomato ragu", price: "৳420" },
        { name: "Grilled Chicken Steak", desc: "Served with mashed potatoes and sautéed veg", price: "৳450" },
      ]
    },
    {
      id: "mains",
      label: "Bengali & Indian Mains",
      items: [
        { name: "Chicken Bhuna", desc: "Traditional slow-cooked spicy chicken", price: "৳320" },
        { name: "Mutton Kalia", desc: "Rich and flavorful mutton curry", price: "৳480" },
        { name: "Dal Tadka", desc: "Yellow lentils tempered with cumin and garlic", price: "৳180" },
        { name: "Vegetable Curry", desc: "Mixed seasonal veggies in mild spices", price: "৳200" },
      ]
    },
    {
      id: "desserts",
      label: "Desserts",
      items: [
        { name: "Chocolate Lava Cake", desc: "Warm cake with molten center & vanilla ice cream", price: "৳250" },
        { name: "Belgian Waffle", desc: "Served with chocolate syrup and whipped cream", price: "৳220" },
        { name: "Caramel Pudding", desc: "Classic smooth custard dessert", price: "৳150" },
        { name: "Brownie with Ice Cream", desc: "Fudgy walnut brownie served warm", price: "৳200" },
      ]
    },
    {
      id: "beverages",
      label: "Beverages",
      items: [
        { name: "Cold Coffee", desc: "Classic blended cold coffee with ice cream", price: "৳180" },
        { name: "Fresh Lemon Tea", desc: "Refreshing hot tea with lemon and mint", price: "৳80" },
        { name: "Watermelon Juice", desc: "Freshly squeezed seasonal juice", price: "৳150" },
        { name: "Virgin Mojito", desc: "Mint, lime, and soda refresher", price: "৳160" },
      ]
    }
  ];

  return (
    <section id="menu" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-serif mb-4 text-foreground"
          >
            Our <span className="text-primary">Menu</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground"
          >
            From quick bites to hearty meals, everything is prepared fresh with love. Perfect for sharing!
          </motion.p>
        </div>

        <Tabs defaultValue="starters" className="w-full max-w-4xl mx-auto">
          <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-transparent mb-8">
            {menuCategories.map((cat) => (
              <TabsTrigger 
                key={cat.id} 
                value={cat.id}
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-transparent data-[state=inactive]:border-border data-[state=inactive]:bg-background px-6 py-2 transition-all"
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {menuCategories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0 outline-none">
              <div className="grid md:grid-cols-2 gap-6">
                {cat.items.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex justify-between items-start border-b border-border/50 pb-4 last:border-0"
                  >
                    <div>
                      <h4 className="font-bold text-lg text-foreground">{item.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                    </div>
                    <div className="font-bold text-primary font-serif text-lg whitespace-nowrap pl-4">
                      {item.price}
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-xl" variant="outline">View Full Menu</Button>
          <Button size="lg" className="rounded-xl bg-[#25D366] hover:bg-[#128C7E] text-white border-none" asChild>
             <a href="https://wa.me/8801825655656?text=Hi%20Celebrate%20Cafe%2C%20I'd%20like%20to%20place%20an%20order" target="_blank" rel="noreferrer">
              Order via WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
