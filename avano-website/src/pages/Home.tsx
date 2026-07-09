import React, { lazy, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

// Lazy-load everything below the fold to reduce initial JS parse time
const About       = lazy(() => import('@/components/About'));
const MenuPreview = lazy(() => import('@/components/MenuPreview'));
const Gallery     = lazy(() => import('@/components/Gallery'));
const Reservation = lazy(() => import('@/components/Reservation'));
const Reviews     = lazy(() => import('@/components/Reviews'));
const Contact     = lazy(() => import('@/components/Contact'));
const Footer      = lazy(() => import('@/components/Footer'));

// Minimal skeleton shown while each lazy section loads
const SectionSkeleton = () => (
  <div className="py-24 flex items-center justify-center" aria-hidden="true">
    <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
  </div>
);

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />
      <main>
        {/* Hero is eager — it is the LCP element */}
        <section id="home"><Hero /></section>

        <Suspense fallback={<SectionSkeleton />}>
          <section id="about"><About /></section>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <section id="menu"><MenuPreview /></section>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <section id="gallery"><Gallery /></section>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <section id="reservation"><Reservation /></section>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <section id="reviews"><Reviews /></section>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <section id="contact"><Contact /></section>
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
