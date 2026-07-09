import { useState } from "react";
import { motion } from "framer-motion";
import { Cake, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

export function PartyBooking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    occasion: "",
    date: "",
    guests: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Celebrate Cafe, I'd like to book a table/party!%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Occasion:* ${formData.occasion}%0A*Date:* ${formData.date}%0A*Guests:* ${formData.guests}`;
    window.open(`https://wa.me/8801825655656?text=${text}`, "_blank");
  };

  return (
    <section id="party-bookings" className="py-20 md:py-28 bg-muted relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 text-primary rounded-xl mb-6">
              <Cake size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6 text-foreground">
              Let's <span className="text-primary">Celebrate</span> Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {/* PLACEHOLDER - confirm with owner what they actually offer */}
              Birthdays, anniversaries, or just a big family get-together — we've got the space, the food, and the vibes to make your day special. Fill out the form, and we'll confirm your booking on WhatsApp!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-foreground font-medium">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shadow-sm">
                  <Users size={20} className="text-secondary" />
                </div>
                Capacity for small to medium groups
              </div>
              <div className="flex items-center gap-4 text-foreground font-medium">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shadow-sm">
                  <Calendar size={20} className="text-primary" />
                </div>
                Custom decoration arrangements available
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="border-border/50 shadow-xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary to-secondary"></div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Book Your Table</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input 
                        id="name" 
                        required 
                        placeholder="e.g. Rafiq Ahmed" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        required 
                        placeholder="e.g. 018..." 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="occasion">Occasion</Label>
                    <Select required onValueChange={(val) => setFormData({...formData, occasion: val})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Birthday">Birthday Party</SelectItem>
                        <SelectItem value="Anniversary">Anniversary</SelectItem>
                        <SelectItem value="Get-Together">Friends Get-Together</SelectItem>
                        <SelectItem value="Family Dinner">Family Dinner</SelectItem>
                        <SelectItem value="Other">Other Celebration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date & Time</Label>
                      <Input 
                        id="date" 
                        required 
                        placeholder="e.g. Friday 7 PM" 
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guests">Number of Guests</Label>
                      <Input 
                        id="guests" 
                        required 
                        type="number" 
                        min="1" 
                        placeholder="e.g. 5" 
                        value={formData.guests}
                        onChange={(e) => setFormData({...formData, guests: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full mt-4 text-base h-12 rounded-xl">
                    Request Booking via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
