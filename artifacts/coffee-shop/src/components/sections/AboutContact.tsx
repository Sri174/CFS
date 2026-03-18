import { motion } from 'framer-motion';
import { MapPin, Clock, Mail, Instagram, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function AboutContact() {
  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        
        {/* About Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={`${import.meta.env.BASE_URL}images/about-cafe.png`} 
                alt="Cafe Interior" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl m-4" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-2xl hidden md:block animate-float-slow">
              <span className="font-display text-4xl font-bold text-primary block">Est.</span>
              <span className="text-xl tracking-widest font-medium">2024</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Where Craft Meets <br />
              <span className="text-primary italic">Innovation</span>
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Founded on the belief that coffee is both a science and an art, Lumina was created to push boundaries. We source only the top 1% of specialty grade beans, roasting them in small batches to highlight their unique terroir.
              </p>
              <p>
                But our true signature is our bespoke 3D printing technology. By extracting pure coffee essence, we can print highly detailed, sepia-toned images directly onto the microfoam of your latte. It's not just a drink; it's a personalized experience.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Contact/Location Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-2xl col-span-1"
          >
            <h3 className="font-display text-2xl font-bold mb-8">Visit Us</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Location</h4>
                  <p className="text-muted-foreground">123 Artisan Ave, Coffee District<br/>Seattle, WA 98101</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Hours</h4>
                  <p className="text-muted-foreground">Mon-Fri: 7am - 7pm<br/>Sat-Sun: 8am - 8pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Contact</h4>
                  <p className="text-muted-foreground">hello@luminacoffee.com<br/>(555) 123-4567</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-8 rounded-2xl col-span-1 lg:col-span-2"
          >
            <h3 className="font-display text-2xl font-bold mb-2">Drop a Line</h3>
            <p className="text-muted-foreground mb-8">Have a question or want to book a private event? Let us know.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <Button type="submit" className="w-full md:w-auto">
                Send Message
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
