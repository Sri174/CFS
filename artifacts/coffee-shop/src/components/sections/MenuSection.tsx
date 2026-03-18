import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { menuItems, MenuItem } from '@/data/menu';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

const CATEGORIES = ['All', 'Latte Art', 'Espresso', 'Cold Brew', 'Pastries'];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addItem } = useCart();

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Curated <span className="text-primary italic">Selections</span>
            </h2>
            <p className="text-muted-foreground max-w-md">
              Sourced globally, roasted locally. Discover our artisanal menu designed to elevate your coffee experience.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                    : 'bg-secondary/50 text-foreground hover:bg-secondary'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={() => addItem(item)} />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

function MenuCard({ item, onAdd }: { item: MenuItem; onAdd: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="glass-panel p-6 rounded-2xl flex flex-col group relative overflow-hidden"
    >
      {/* Popular Badge */}
      {item.isPopular && (
        <div className="absolute top-4 right-4 bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/30">
          Popular
        </div>
      )}

      <div className="mb-2">
        <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
          {item.category}
        </span>
        <h3 className="text-xl font-display font-bold mb-2 pr-12">{item.name}</h3>
      </div>
      
      <p className="text-muted-foreground text-sm flex-1 mb-6 leading-relaxed">
        {item.description}
      </p>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
        <span className="font-display text-2xl font-bold">{formatPrice(item.price)}</span>
        <button
          onClick={onAdd}
          className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors group-hover:scale-110"
          aria-label={`Add ${item.name} to cart`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}
