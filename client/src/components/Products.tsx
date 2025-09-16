import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Products() {
  // todo: remove mock functionality
  const products = [
    {
      id: 1,
      title: "AI-Powered Analytics Platform",
      description: "Revolutionary data analytics platform that leverages artificial intelligence to provide actionable insights and predictive analytics.",
      status: "Coming Soon",
      category: "Artificial Intelligence",
      icon: "🤖"
    },
    {
      id: 2,
      title: "Quantum Computing Solutions",
      description: "Next-generation quantum computing frameworks designed to solve complex computational problems at unprecedented speeds.",
      status: "In Development",
      category: "Quantum Technology",
      icon: "⚛️"
    },
    {
      id: 3,
      title: "IoT Smart Infrastructure",
      description: "Comprehensive IoT ecosystem for smart cities and connected infrastructure management with real-time monitoring.",
      status: "Beta Testing",
      category: "Internet of Things",
      icon: "🌐"
    },
    {
      id: 4,
      title: "Blockchain Security Suite",
      description: "Enterprise-grade blockchain solutions for secure transactions and decentralized applications with advanced cryptography.",
      status: "Planning",
      category: "Blockchain",
      icon: "🔐"
    },
    {
      id: 5,
      title: "AR/VR Development Kit",
      description: "Complete augmented and virtual reality development platform for creating immersive digital experiences.",
      status: "Research Phase",
      category: "Extended Reality",
      icon: "🥽"
    },
    {
      id: 6,
      title: "Edge Computing Network",
      description: "Distributed edge computing infrastructure that brings computation and data storage closer to data sources.",
      status: "Conceptual",
      category: "Edge Computing",
      icon: "⚡"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Beta Testing": return "bg-chart-1 text-white";
      case "In Development": return "bg-primary text-white";
      case "Coming Soon": return "bg-muted text-muted-foreground";
      case "Planning": return "bg-secondary text-secondary-foreground";
      case "Research Phase": return "bg-accent text-accent-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-primary">Products</span> & Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our innovative portfolio of cutting-edge technologies and solutions 
            that are shaping the future across multiple industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="hover-elevate transition-all duration-300 group"
              data-testid={`card-product-${product.id}`}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-3xl">{product.icon}</div>
                  <Badge className={getStatusColor(product.status)}>
                    {product.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {product.title}
                </CardTitle>
                <div className="text-sm text-muted-foreground font-medium">
                  {product.category}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {product.description}
                </p>
                <Button 
                  variant="outline" 
                  className="w-full"
                  data-testid={`button-learn-more-${product.id}`}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            data-testid="button-view-all-products"
            className="bg-primary hover:bg-primary/90"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}