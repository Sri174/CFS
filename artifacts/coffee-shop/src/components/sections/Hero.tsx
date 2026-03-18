import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Coffee, ChevronDown } from 'lucide-react';

export function Hero() {
  
  // Create an array of steam particles with random delays
  const steamParticles = Array.from({ length: 6 }).map((_, i) => (
    <div
      key={`steam-${i}`}
      className="steam-particle w-12 h-12"
      style={{
        left: `${40 + Math.random() * 20}%`,
        bottom: '20%',
        animationDelay: `${Math.random() * 2}s`,
      }}
    />
  ));

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Dark espresso beans" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      {/* Floating Coffee Beans Deco */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        <Coffee className="absolute top-1/4 left-[10%] w-8 h-8 text-primary animate-float-slow rotate-12" />
        <Coffee className="absolute top-1/3 right-[15%] w-12 h-12 text-primary animate-float-medium -rotate-45" />
        <Coffee className="absolute bottom-1/4 left-[20%] w-6 h-6 text-primary animate-float-fast rotate-90" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-20">
        
        {/* Steam Effect Container relative to text */}
        <div className="relative w-full max-w-lg mx-auto h-32 mb-4 pointer-events-none">
          {steamParticles}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            The Future of Coffee
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 text-glow">
            Your Face, <br className="hidden md:block" />
            <span className="text-primary italic">In Your Coffee.</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience the world's first 3D photo printed latte art. 
            Rich espresso, velvety microfoam, and your memory rendered in perfect detail.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={() => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Try 3D Latte Art Demo
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Full Menu
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce cursor-pointer hover:text-primary transition-colors"
        onClick={() => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="sr-only">Scroll down</span>
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}
