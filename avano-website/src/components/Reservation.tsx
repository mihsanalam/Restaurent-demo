import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';

export default function Reservation() {
  const form = useForm({
    defaultValues: {
      name: '',
      phone: '',
      date: '',
      time: '',
      guests: '',
      occasion: ''
    }
  });

  const onSubmit = (data: any) => {
    const text = `Hi AVANO, I would like to reserve a table.%0A%0A*Name:* ${data.name}%0A*Phone:* ${data.phone}%0A*Date:* ${data.date}%0A*Time:* ${data.time}%0A*Guests:* ${data.guests}%0A*Occasion:* ${data.occasion || 'None'}`;
    window.open(`https://wa.me/8801898876666?text=${text}`, '_blank');
  };

  return (
    <section className="py-24 bg-[#0a0a0a] relative border-t border-white/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Reserve Your Table</h2>
          <p className="text-muted-foreground">
            Join us for an unforgettable evening above the city.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-black/50 p-8 md:p-12 border border-white/5"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground font-serif uppercase tracking-widest text-xs">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your full name" className="bg-transparent border-white/10 rounded-none focus-visible:ring-primary" {...field} required />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground font-serif uppercase tracking-widest text-xs">Phone</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Your phone number" className="bg-transparent border-white/10 rounded-none focus-visible:ring-primary" {...field} required />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground font-serif uppercase tracking-widest text-xs">Date</FormLabel>
                      <FormControl>
                        <Input type="date" className="bg-transparent border-white/10 rounded-none focus-visible:ring-primary text-foreground" {...field} required />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground font-serif uppercase tracking-widest text-xs">Time</FormLabel>
                      <FormControl>
                        <Input type="time" className="bg-transparent border-white/10 rounded-none focus-visible:ring-primary text-foreground" {...field} required />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="guests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground font-serif uppercase tracking-widest text-xs">Number of Guests</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} required>
                        <FormControl>
                          <SelectTrigger className="bg-transparent border-white/10 rounded-none focus:ring-primary">
                            <SelectValue placeholder="Select guests" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-[#111] border-white/10 rounded-none">
                          {[1,2,3,4,5,6,7,8,9,"10+"].map(num => (
                            <SelectItem key={num} value={num.toString()} className="focus:bg-primary/20 focus:text-primary">{num} {num === 1 ? 'Guest' : 'Guests'}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="occasion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground font-serif uppercase tracking-widest text-xs">Occasion (Optional)</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-transparent border-white/10 rounded-none focus:ring-primary">
                            <SelectValue placeholder="Select occasion" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-[#111] border-white/10 rounded-none">
                          <SelectItem value="Birthday" className="focus:bg-primary/20 focus:text-primary">Birthday</SelectItem>
                          <SelectItem value="Anniversary" className="focus:bg-primary/20 focus:text-primary">Anniversary</SelectItem>
                          <SelectItem value="Business" className="focus:bg-primary/20 focus:text-primary">Business</SelectItem>
                          <SelectItem value="Other" className="focus:bg-primary/20 focus:text-primary">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-6 text-center space-y-4">
                <Button type="submit" size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-12 py-6 text-lg">
                  Request Reservation
                </Button>
                
                <div className="flex items-center justify-center text-muted-foreground text-sm mt-6">
                  <span className="mr-2">Or call us directly:</span>
                  <a href="tel:01898876666" className="flex items-center text-primary hover:underline">
                    <Phone className="w-3 h-3 mr-1" />
                    01898876666
                  </a>
                </div>
              </div>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
