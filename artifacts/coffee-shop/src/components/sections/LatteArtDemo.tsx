import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Wand2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { menuItems } from '@/data/menu';

const SAMPLE_PHOTOS = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop", // woman portrait
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop", // man portrait
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop", // woman portrait 2
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=400&fit=crop", // dog portrait
];

export function LatteArtDemo() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const { addItem } = useCart();

  const handleSelectPhoto = (url: string) => {
    setSelectedPhoto(null); // reset to trigger animation
    setIsPrinting(false);
    setTimeout(() => {
      setSelectedPhoto(url);
    }, 100);
  };

  const handlePrint = () => {
    if (!selectedPhoto) return;
    setIsPrinting(true);
    // Simulate printing time
    setTimeout(() => {
      setIsPrinting(false);
    }, 3000);
  };

  const handleOrder = () => {
    const specialItem = menuItems.find(i => i.id === "la-1");
    if (specialItem) addItem(specialItem);
  };

  return (
    <section id="experience" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Interactive <span className="text-primary">3D Printing</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Select a photo below to see how our precision 3D printer transforms espresso extract into a masterpiece on your latte.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Controls Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 order-2 lg:order-1"
          >
            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                1. Choose a Photo
              </h3>
              <div className="grid grid-cols-4 gap-3 mb-6">
                {SAMPLE_PHOTOS.map((photo, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectPhoto(photo)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedPhoto === photo ? 'border-primary scale-95 shadow-[0_0_15px_rgba(198,151,73,0.5)]' : 'border-transparent hover:border-primary/50'
                    }`}
                  >
                    <img src={photo} alt="Sample" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
                <div className="h-px flex-1 bg-border" />
                <span>OR</span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <Button variant="outline" className="w-full flex gap-2">
                <Upload className="w-4 h-4" /> Upload Your Own
              </Button>
            </div>

            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">2. Preview & Print</h3>
              <Button 
                onClick={handlePrint} 
                disabled={!selectedPhoto || isPrinting}
                className="w-full mb-4 group"
              >
                {isPrinting ? (
                  <span className="flex items-center gap-2">
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                      <Wand2 className="w-4 h-4" />
                    </motion.div>
                    Printing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Simulate Print <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>

              <Button 
                variant="secondary" 
                onClick={handleOrder}
                className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border-primary/20"
              >
                Order This Drink Now
              </Button>
            </div>
          </motion.div>

          {/* Visualizer Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-1 lg:order-2 flex justify-center items-center min-h-[400px]"
          >
            {/* The Coffee Cup Base */}
            <div className="relative w-80 h-80 rounded-full shadow-2xl shadow-black/50">
              <img 
                src={`${import.meta.env.BASE_URL}images/latte-base.png`} 
                alt="Blank Latte" 
                className="w-full h-full object-cover rounded-full"
              />
              
              {/* The Printed Photo Overlay */}
              <AnimatePresence>
                {selectedPhoto && (
                  <motion.div
                    key={selectedPhoto}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: isPrinting ? [0, 0.2, 0.4, 0.6, 0.8] : 0.8,
                      scale: 1,
                      clipPath: isPrinting 
                        ? ['circle(0% at 50% 50%)', 'circle(100% at 50% 50%)'] 
                        : 'circle(100% at 50% 50%)'
                    }}
                    transition={{ 
                      opacity: { duration: isPrinting ? 3 : 0.5 },
                      clipPath: { duration: isPrinting ? 3 : 0.5, ease: "easeInOut" }
                    }}
                    className="absolute inset-4 rounded-full overflow-hidden flex items-center justify-center sepia-coffee-filter"
                  >
                    <img 
                      src={selectedPhoto} 
                      alt="Printed portrait" 
                      className="w-full h-full object-cover opacity-80"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scanning Laser Line Effect during printing */}
              <AnimatePresence>
                {isPrinting && (
                  <motion.div
                    initial={{ top: '0%', opacity: 0 }}
                    animate={{ top: '100%', opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 3, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-primary shadow-[0_0_10px_#C69749] z-20"
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Decorative ring */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-[340px] h-[340px] border border-primary/20 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute w-[360px] h-[360px] border border-dashed border-primary/10 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
