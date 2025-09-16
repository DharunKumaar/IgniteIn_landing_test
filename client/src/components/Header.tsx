import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-chart-1 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">I</span>
          </div>
          <span className="text-xl font-bold text-foreground">IgniteIn</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-foreground hover:text-primary transition-colors" data-testid="link-nav-home">Home</a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="link-nav-about">About</a>
          <a href="#products" className="text-foreground hover:text-primary transition-colors" data-testid="link-nav-products">Products</a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors" data-testid="link-nav-contact">Contact</a>
        </nav>

        <Button 
          data-testid="button-cta-header"
        >
          Get Started
        </Button>
      </div>
    </header>
  );
}