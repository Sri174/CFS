import { Button } from '@/components/ui/Button';
import { Coffee } from 'lucide-react';
import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center glass-panel p-12 rounded-3xl max-w-md mx-4">
        <Coffee className="w-16 h-16 text-primary mx-auto mb-6 animate-float-medium" />
        <h1 className="font-display text-5xl font-bold text-foreground mb-4">404</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Oops! Looks like this cup is empty. The page you're looking for doesn't exist.
        </p>
        <Link href="/">
          <Button size="lg" className="w-full">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
