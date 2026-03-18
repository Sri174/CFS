import { motion } from 'framer-motion';

// Using unsplash IDs to generate specific sizes for the masonry layout
const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&h=700&fit=crop", // pouring latte art
  "https://images.unsplash.com/photo-1511920170033-f8396924c648?w=500&h=500&fit=crop", // coffee cup top down
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=800&fit=crop", // cafe interior
  "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=500&h=600&fit=crop", // beans macro
  "https://images.unsplash.com/photo-1507133750070-44ecfeca646f?w=500&h=500&fit=crop", // barista at work
  "https://images.unsplash.com/photo-1495474472207-464a8d424b32?w=500&h=700&fit=crop", // vintage machine
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            The <span className="text-primary italic">Aesthetic</span>
          </h2>
          <p className="text-muted-foreground">
            A glimpse into our daily craft. Where technology meets traditional barista artistry.
          </p>
        </motion.div>

        {/* CSS Columns Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                <span className="text-primary-foreground border border-white/30 px-6 py-2 rounded-full backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  View
                </span>
              </div>
              <img 
                src={src} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
