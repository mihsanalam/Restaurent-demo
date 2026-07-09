import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import MenuPreview from "@/components/MenuPreview";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import Reviews from "@/components/Reviews";
import LocationVisit from "@/components/LocationVisit";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div id="experience">
          <Experience />
        </div>
        <div id="menu">
          <MenuPreview />
        </div>
        <div id="gallery">
          <Gallery />
        </div>
        <div id="reserve">
          <Reservation />
        </div>
        <div id="reviews">
          <Reviews />
        </div>
        <div id="visit">
          <LocationVisit />
        </div>
      </main>
      <Footer />
    </div>
  );
}
