import { Coffee } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border py-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2">
          <Coffee className="w-6 h-6 text-primary" />
          <span className="font-display text-xl font-bold tracking-widest uppercase">LUMINA</span>
        </div>

        <p className="text-sm text-muted-foreground text-center md:text-left">
          © {new Date().getFullYear()} Lumina Coffee. All rights reserved. <br className="md:hidden"/>
          Crafted with passion and precision.
        </p>

        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
        </div>
        
      </div>
    </footer>
  );
}
