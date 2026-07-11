import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Experience } from '@/components/sections/Experience';
import { Menu } from '@/components/sections/Menu';
import { Gallery } from '@/components/sections/Gallery';
import { Events } from '@/components/sections/Events';
import { Reviews } from '@/components/sections/Reviews';
import { Reservations } from '@/components/sections/Reservations';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <Experience />
      <Menu />
      <Gallery />
      <Events />
      <Reviews />
      <Reservations />
      <Footer />
    </main>
  );
}
