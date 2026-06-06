import { useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryShowcase from '../components/CategoryShowcase';
import Trending from '../components/Trending';
import TodaysDeals from '../components/TodaysDeals';
import FastSelling from '../components/FastSelling';
import NewStock from '../components/NewStock';
import Footer from '../components/Footer';

function HomePage() {
  const observerRef = useRef(null);

  useEffect(() => {
    // Only animate sections that are NOT already visible on page load
    const elements = document.querySelectorAll('.animate-on-scroll');

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Unobserve after triggering — prevents re-hiding on scroll back
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(el => observerRef.current.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CategoryShowcase />
        <Trending />
        <TodaysDeals />
        <FastSelling />
        <NewStock />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
