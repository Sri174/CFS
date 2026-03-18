import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { LatteArtDemo } from '@/components/sections/LatteArtDemo';
import { MenuSection } from '@/components/sections/MenuSection';
import { Gallery } from '@/components/sections/Gallery';
import { AboutContact } from '@/components/sections/AboutContact';
import { Footer } from '@/components/layout/Footer';
import { CartSheet } from '@/components/cart/CartSheet';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Global Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />
      <Hero />
      <LatteArtDemo />
      <MenuSection />
      <Gallery />
      <AboutContact />
      <Footer />
      
      <CartSheet />
    </main>
  );
}
