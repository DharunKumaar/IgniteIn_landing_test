import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Futuristic_tech_hero_background_538ff3c8.png";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40" />
      
      {/* Floating Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-16 h-16 rounded-full border-2 border-primary/50 animate-pulse shadow-lg shadow-primary/20" />
        <div className="absolute top-40 right-20 w-8 h-8 bg-chart-1/30 rotate-45 shadow-lg shadow-chart-1/20" />
        <div className="absolute bottom-32 left-20 w-12 h-12 border-2 border-chart-1/60 rotate-12 shadow-lg shadow-chart-1/20" />
        <div className="absolute bottom-20 right-10 w-20 h-20 rounded-full border border-primary/40 shadow-lg shadow-primary/20" />
        <div className="absolute top-32 right-32 w-6 h-6 bg-primary/40 rounded-full animate-pulse" />
        <div className="absolute bottom-40 left-32 w-10 h-10 border border-chart-1/50 rotate-45" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
            IgniteIn
          </span>
          <br />
          <span className="text-foreground">Innovations</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Building technologies that shape everything
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            data-testid="button-discover-more"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
          >
            Discover More
          </Button>
          <Button 
            size="lg"
            variant="outline"
            data-testid="button-learn-more"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg"
          >
            Learn More
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}