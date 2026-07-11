import { useState } from 'react';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';

export function Reservations() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section id="reservations" className="py-16 md:py-32 bg-background border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="bg-card border border-white/5 rounded-sm p-8 md:p-16 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <FadeIn>
                <span className="uppercase tracking-[0.2em] text-primary text-sm block mb-4">Book Your Table</span>
                <h2 className="text-4xl md:text-5xl mb-6">Reserve the Oasis</h2>
                <p className="text-muted-foreground font-light mb-8">
                  Ensure your spot under the open sky. For same-day reservations or parties larger than 8, please contact us directly.
                </p>
                
                <div className="space-y-6 text-sm font-light text-foreground/80">
                  <div className="flex items-center gap-4">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <span>Dinner: 5:00 PM – 11:30 PM (Daily)</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                    <span>+880 1407-090455</span>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div>
              <FadeIn delay={0.2}>
                {status === 'success' ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 bg-white/5 rounded-md border border-primary/20">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 text-primary">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h3 className="text-2xl font-serif text-white mb-2">Request Received</h3>
                    <p className="text-muted-foreground font-light px-6">
                      Your reservation request has been submitted. Our team will contact you shortly to confirm your booking.
                    </p>
                    <Button 
                      variant="outline" 
                      className="mt-8"
                      onClick={() => setStatus('idle')}
                    >
                      Make Another Booking
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="reservation-date" className="text-xs uppercase tracking-wider text-muted-foreground">Date</label>
                        <Input id="reservation-date" type="date" required className="bg-background/50 border-white/10 w-full" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="reservation-time" className="text-xs uppercase tracking-wider text-muted-foreground">Time</label>
                        <Select id="reservation-time" required defaultValue="" className="bg-background/50 border-white/10 w-full">
                          <option value="" disabled className="bg-card text-foreground">Select Time</option>
                          <option value="18:00" className="bg-card text-foreground">6:00 PM</option>
                          <option value="19:00" className="bg-card text-foreground">7:00 PM</option>
                          <option value="20:00" className="bg-card text-foreground">8:00 PM</option>
                          <option value="21:00" className="bg-card text-foreground">9:00 PM</option>
                          <option value="22:00" className="bg-card text-foreground">10:00 PM</option>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="reservation-guests" className="text-xs uppercase tracking-wider text-muted-foreground">Guests</label>
                        <Select id="reservation-guests" required defaultValue="2" className="bg-background/50 border-white/10 w-full">
                          <option value="2" className="bg-card text-foreground">2 People</option>
                          <option value="3" className="bg-card text-foreground">3 People</option>
                          <option value="4" className="bg-card text-foreground">4 People</option>
                          <option value="5" className="bg-card text-foreground">5 People</option>
                          <option value="6" className="bg-card text-foreground">6 People</option>
                          <option value="7" className="bg-card text-foreground">7 People</option>
                          <option value="8" className="bg-card text-foreground">8 People</option>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="reservation-name" className="text-xs uppercase tracking-wider text-muted-foreground">Full Name</label>
                        <Input id="reservation-name" type="text" required placeholder="John Doe" className="bg-background/50 border-white/10 w-full" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="reservation-phone" className="text-xs uppercase tracking-wider text-muted-foreground">Phone Number</label>
                      <Input id="reservation-phone" type="tel" required placeholder="+880 1XXX-XXXXXX" className="bg-background/50 border-white/10 w-full" />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full mt-4"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? 'Processing...' : 'Request Reservation'}
                    </Button>
                  </form>
                )}
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
