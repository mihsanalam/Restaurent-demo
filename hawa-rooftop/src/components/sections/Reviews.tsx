import { FadeIn } from '@/components/FadeIn';

const reviews = [
  {
    text: "An absolute gem in Mirpur. The bamboo lighting and the open-air breeze made it feel like we weren't even in Dhaka anymore. The Saffron Biryani was incredible.",
    author: "Zarif R.",
    role: "Local Guide"
  },
  {
    text: "Perfect for our anniversary. The staff went above and beyond to decorate our table, and the skyline views at twilight were breathtaking. 10/10 experience.",
    author: "Nabila A.",
    role: "Guest"
  },
  {
    text: "Finally, a premium fine dining spot that gets the atmosphere right. The chaotic city below, but pure calm and luxury up on the terrace.",
    author: "Fahim M.",
    role: "Food Critic"
  }
];

export function Reviews() {
  return (
    <section className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <FadeIn>
            <div className="flex items-center gap-2 text-primary mb-4 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">4.0 Stars</h2>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Based on 1,062 Reviews</p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <FadeIn key={idx} delay={idx * 0.2}>
              <div className="bg-card border border-white/5 p-8 rounded-sm h-full flex flex-col justify-between">
                <div className="mb-8 relative">
                  <svg className="absolute -top-4 -left-4 w-10 h-10 text-primary/20 transform -scale-x-100" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm18 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
                  </svg>
                  <p className="text-foreground/80 font-light leading-relaxed italic relative z-10">"{review.text}"</p>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-primary">{review.author}</h4>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
